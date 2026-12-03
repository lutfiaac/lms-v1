import { activityEvidence, tasks } from './tasks.js';

export function evidenceQueue(attemptId) {
  const key = 'lmsku:study:evidence:' + attemptId;
  const read = () => JSON.parse(localStorage.getItem(key)) ?? { certificates: [] };
  const write = state => localStorage.setItem(key, JSON.stringify(state));

  return {
    enqueueCertificate(data) {
      const state = read();
      const duplicate = state.certificates.some(item =>
        item.data.stage === data.stage && item.data.reason === data.reason);
      if (duplicate) return;
      state.certificates.push({ eventId: crypto.randomUUID(), type: 'certificate_download', data });
      write(state);
    },
    next(attempt, progress) {
      const state = read();
      if (state.pending) return state.pending;
      const activity = tasks[attempt.task].activities.find(id =>
        progress.completed.includes(id) && !Object.hasOwn(attempt.evidence, activityEvidence(id)));
      let candidate = state.certificates[0];
      if (activity) {
        candidate = {
          eventId: crypto.randomUUID(),
          type: 'activity_completed',
          data: { activity: activityEvidence(activity) },
        };
      } else if (attempt.task === 2 && progress.moduleCompleted) {
        candidate = {
          eventId: crypto.randomUUID(),
          type: 'module_completed',
          data: { status: 'completed' },
        };
      }
      if (!candidate) return null;
      if (candidate.data.stage === 'unverified' && attempt.eventCount >= 199) {
        this.accepted(candidate);
        return this.next(attempt, progress);
      }
      state.pending = { ...candidate, sequence: attempt.eventCount + 1 };
      write(state);
      return state.pending;
    },
    accepted(event) {
      const state = read();
      state.certificates = state.certificates.filter(item => item.eventId !== event.eventId);
      delete state.pending;
      write(state);
    },
    resequence(event, sequence) {
      const state = read();
      state.pending = { ...event, sequence };
      write(state);
    },
    hasSurrender() {
      return read().surrender === true;
    },
    saveSurrender() {
      write({ ...read(), surrender: true });
    },
    clear() {
      localStorage.removeItem(key);
    },
  };
}
