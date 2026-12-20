import type { ResumeData } from '../types/resume';

const STORAGE_KEY_DRAFTS = 'foliodraft_resumes_v1';
const STORAGE_KEY_ACTIVE = 'foliodraft_active_id_v1';

export function loadDrafts(): ResumeData[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_DRAFTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as ResumeData[]) : [];
  } catch {
    return [];
  }
}

export function saveDrafts(drafts: ResumeData[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_DRAFTS, JSON.stringify(drafts));
  } catch {
    // Handle quota errors gracefully without crashing the editor
  }
}

export function loadActiveDraftId(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY_ACTIVE);
  } catch {
    return null;
  }
}

export function saveActiveDraftId(id: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_ACTIVE, id);
  } catch {
    // Ignore storage access errors
  }
}
