const RECORDS_KEY = 'aquacheck.records.v2';
const LEARNED_KEY = 'aquacheck.learned.v1';

export function loadRecords() {
  try {
    const value = JSON.parse(localStorage.getItem(RECORDS_KEY) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function saveRecords(records) {
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

export function loadLearned() {
  try {
    return localStorage.getItem(LEARNED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveLearned() {
  try {
    localStorage.setItem(LEARNED_KEY, 'true');
    return true;
  } catch {
    return false;
  }
}
