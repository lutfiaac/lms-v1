const filename = 'sertifikat-pasar-modal-basic.pdf';
const pdfMime = 'application/pdf';
const pdfHeader = '%PDF-';
const maxPdfSize = 50 * 1024 * 1024;

function unverified(reason) {
  return { stage: 'unverified', reason };
}

function openCertificate(url) {
  const tab = window.open('about:blank', '_blank');
  if (!tab) return unverified('response_inaccessible');
  tab.opener = null;
  tab.location.replace(url);
  return { stage: 'link_opened' };
}

function downloadCertificate(url) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
}

async function verifyDownload(url, stillActive) {
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  } catch {
    if (stillActive()) downloadCertificate(url);
    return unverified('response_inaccessible');
  }

  try {
    const mimeType = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    const length = Number(response.headers.get('content-length'));
    if (response.status !== 200 || mimeType !== pdfMime || length > maxPdfSize) {
      throw new Error('invalid_pdf_response');
    }
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength < 6 || bytes.byteLength > maxPdfSize
      || new TextDecoder().decode(bytes.slice(0, 5)) !== pdfHeader) {
      throw new Error('invalid_pdf_bytes');
    }
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    const sha256 = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
    if (!stillActive()) return null;
    const blob = URL.createObjectURL(new Blob([bytes], { type: pdfMime }));
    downloadCertificate(blob);
    setTimeout(() => URL.revokeObjectURL(blob), 60000);
    return {
      stage: 'pdf_checked',
      httpStatus: response.status,
      mimeType,
      pdfHeader,
      byteLength: bytes.byteLength,
      sha256,
    };
  } catch {
    if (stillActive()) downloadCertificate(url);
    return unverified('pdf_check_failed');
  }
}

export function observeCertificateActions(canTrack, record, signal) {
  const expected = new URL('assets/' + filename, location.href).href;
  let downloading = false;

  async function track(event) {
    if (!event.isTrusted || event.defaultPrevented || !canTrack()) return;
    const link = event.target.closest('[data-certificate="pasar-modal-basic"] a');
    if (!link || link.href !== expected) return;

    if (link.matches('.certificate-view, .certificate-preview') && event.button < 2) {
      event.preventDefault();
      record(openCertificate(link.href));
    }
    if (link.matches('.certificate-download') && event.type === 'click') {
      event.preventDefault();
      if (downloading) return;
      downloading = true;
      try {
        const data = await verifyDownload(link.href, canTrack);
        if (data && canTrack()) record(data);
      } finally {
        downloading = false;
      }
    }
  }

  document.addEventListener('click', track, { signal });
  document.addEventListener('auxclick', track, { signal });
}
