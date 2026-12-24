export interface CourseVideo {
  number: number;
  id: string;
  title: string;
  url: string;
  watched: boolean;
  watchedAt?: string;
  note?: string;
  postUrl?: string;
}

export interface Course {
  slug: string;
  title: string;
  channel: string;
  playlistId: string;
  playlistUrl: string;
  status: 'active' | 'completed';
  startedAt: string;
  completedAt?: string;
  lastUpdated: string;
  currentVideoNumber: number;
  videos: CourseVideo[];
}

const modules = import.meta.glob<{ default: Course }>('./courses/*.json', { eager: true });

export function getAllCourses(): Course[] {
  return Object.values(modules)
    .map((m) => m.default)
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === 'active' ? -1 : 1;
      return (b.lastUpdated || '').localeCompare(a.lastUpdated || '');
    });
}

export function getActiveCourse(): Course | null {
  return getAllCourses().find((c) => c.status === 'active') || null;
}

export function getCompletedCourses(): Course[] {
  return getAllCourses().filter((c) => c.status === 'completed');
}

export function getCourseStats(course: Course) {
  const total = course.videos.length;
  const watched = course.videos.filter((v) => v.watched).length;
  const notes = course.videos.filter((v) => Boolean(v.note && v.note.trim())).length;
  const percent = total > 0 ? Math.round((watched / total) * 100) : 0;
  return { total, watched, notes, percent };
}

export function getLatestWatched(course: Course, limit = 5): CourseVideo[] {
  const seen = new Set<string>();
  return course.videos
    .filter((v) => {
      if (!v.watched) return false;
      const key = v.id || String(v.number);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => b.number - a.number)
    .slice(0, limit);
}

export function formatShortDate(isoDate?: string): string {
  if (!isoDate) return '';
  const hasTime = isoDate.includes('T');
  const d = new Date(hasTime ? isoDate : `${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}

export function formatDateTime(isoDate?: string): string {
  if (!isoDate) return '';
  if (!isoDate.includes('T')) return formatShortDate(isoDate);
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  const datePart = d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
  const timePart = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  });
  return `${datePart} · ${timePart} IST`;
}

export function cleanVideoTitle(title: string): string {
  return title
    .replace(/\s*\|\s*(?:JAVA|Java)\s+Full\s+Course(?:\s+for\s+Beginners\s+in\s+2026|\s+#\d+)\s*$/i, '')
    .trim();
}
