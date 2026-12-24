import fs from 'node:fs';
import path from 'node:path';

const COURSES_DIR = path.resolve(process.cwd(), 'src/data/courses');
fs.mkdirSync(COURSES_DIR, { recursive: true });

const TODAY = new Date().toISOString().slice(0, 10);
const NOW_ISO = new Date().toISOString();

function extractPlaylistId(input) {
  if (!input) return '';
  try {
    const u = new URL(input);
    const id = u.searchParams.get('list');
    if (id) return id;
  } catch {
    // Allow passing bare playlist ID directly
  }
  return input.trim();
}

function validatePostUrl(input) {
  const clean = (input || '').trim();
  if (!clean || clean === '_No response_') return '';
  try {
    const u = new URL(clean);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') {
      throw new Error('Post URL must start with https://');
    }
    return u.toString();
  } catch {
    throw new Error(`Invalid X post URL: ${clean}`);
  }
}

function extractFlag(rawArgs, flag) {
  const idx = rawArgs.indexOf(flag);
  if (idx === -1) return { value: '', rest: rawArgs };
  const value = rawArgs[idx + 1] || '';
  const rest = [...rawArgs.slice(0, idx), ...rawArgs.slice(idx + 2)];
  return { value, rest };
}

async function fetchPlaylist(playlistId) {
  const url = `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });
  if (!res.ok) throw new Error(`Failed to fetch YouTube playlist (${res.status})`);
  const html = await res.text();
  const match = html.match(/var ytInitialData = (\{.+?\});<\/script>/);
  if (!match) throw new Error('Could not parse ytInitialData from YouTube playlist page.');

  const data = JSON.parse(match[1]);
  const title = data.metadata?.playlistMetadataRenderer?.title || 'Untitled Course';
  let channel = '';

  const videos = [];
  const seen = new Set();

  function walk(obj) {
    if (!obj || typeof obj !== 'object') return;
    if (!channel && obj.videoOwnerRenderer?.title?.runs?.[0]?.text) {
      channel = obj.videoOwnerRenderer.title.runs[0].text;
    }
    if (obj.lockupViewModel) {
      const lv = obj.lockupViewModel;
      const id = lv.contentId;
      const vTitle = lv.metadata?.lockupMetadataViewModel?.title?.content || '';
      if (id && id.length === 11 && vTitle && !seen.has(id)) {
        seen.add(id);
        videos.push({
          number: videos.length + 1,
          id,
          title: vTitle,
          url: `https://www.youtube.com/watch?v=${id}&list=${playlistId}`,
          watched: false,
          watchedAt: '',
          note: '',
          postUrl: '',
        });
      }
      return;
    }
    for (const val of Object.values(obj)) {
      if (Array.isArray(val)) val.forEach(walk);
      else if (val && typeof val === 'object') walk(val);
    }
  }
  walk(data);

  if (!videos.length) {
    throw new Error('No videos found in playlist response. YouTube layout may have changed.');
  }

  return { title, channel: channel || 'YouTube', playlistId, playlistUrl: url, videos };
}

function getCourseFiles() {
  return fs
    .readdirSync(COURSES_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => path.join(COURSES_DIR, f));
}

function loadCourse(slug) {
  const file = path.join(COURSES_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) throw new Error(`Course not found: ${slug}`);
  return { file, course: JSON.parse(fs.readFileSync(file, 'utf8')) };
}

function saveCourse(file, course) {
  fs.writeFileSync(file, JSON.stringify(course, null, 2) + '\n', 'utf8');
}

function resolveActiveSlug() {
  const files = getCourseFiles();
  for (const file of files) {
    const c = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (c.status === 'active') return c.slug;
  }
  if (files.length) return path.basename(files[0], '.json');
  throw new Error('No course files found in src/data/courses/.');
}

function printSummary(course) {
  const watchedCount = course.videos.filter((v) => v.watched).length;
  const noteCount = course.videos.filter((v) => v.note && v.note.trim()).length;
  const postCount = course.videos.filter((v) => v.postUrl && v.postUrl.trim()).length;
  console.log(
    `${course.title} (${course.slug}) — ${watchedCount}/${course.videos.length} watched, ${noteCount} notes, ${postCount} X posts, status=${course.status}`
  );
}

const rawArgs = process.argv.slice(2);
const { value: xFlagValue, rest: args } = extractFlag(rawArgs, '--x');
const cmd = args[0] || 'status';

try {
  if (cmd === 'status') {
    for (const file of getCourseFiles()) {
      printSummary(JSON.parse(fs.readFileSync(file, 'utf8')));
    }
  } else if (cmd === 'log' || /^\d+$/.test(cmd)) {
    const numArg = cmd === 'log' ? args[1] : cmd;
    const noteArg = cmd === 'log' ? args.slice(2).join(' ') : args.slice(1).join(' ');
    const videoNumber = Number(numArg);
    if (!Number.isInteger(videoNumber) || videoNumber < 1) {
      throw new Error('Usage: npm run study -- log <videoNumber> [optional note] [--x <url>]');
    }
    const slug = process.env.COURSE_SLUG || resolveActiveSlug();
    const { file, course } = loadCourse(slug);
    const video = course.videos.find((v) => v.number === videoNumber);
    if (!video) throw new Error(`Video #${videoNumber} not found in ${slug} (1–${course.videos.length}).`);
    if (video.watched) {
      throw new Error(
        `Video #${video.number} is already logged (no duplicate entries allowed). Use "note ${video.number} \\"...\\"" to update its note or "post ${video.number} \\"<url>\\"" to attach an X post link.`
      );
    }

    video.watched = true;
    video.watchedAt = NOW_ISO;
    if (noteArg && noteArg.trim() && noteArg.trim() !== '_No response_') {
      video.note = noteArg.trim();
    }
    if (xFlagValue) {
      video.postUrl = validatePostUrl(xFlagValue);
    }
    course.lastUpdated = NOW_ISO;
    course.currentVideoNumber = Math.max(course.currentVideoNumber || 0, videoNumber);

    if (course.videos.every((v) => v.watched)) {
      course.status = 'completed';
      course.completedAt = NOW_ISO;
    }

    saveCourse(file, course);
    console.log(`Logged #${video.number}: ${video.title}`);
    if (video.note) console.log(`Note: ${video.note}`);
    if (video.postUrl) console.log(`X post: ${video.postUrl}`);
    printSummary(course);
  } else if (cmd === 'note') {
    const videoNumber = Number(args[1]);
    const noteText = args.slice(2).join(' ').trim();
    if (!Number.isInteger(videoNumber) || videoNumber < 1 || (!noteText && !xFlagValue)) {
      throw new Error('Usage: npm run study -- note <videoNumber> "<note text>" [--x <url>]');
    }
    const slug = process.env.COURSE_SLUG || resolveActiveSlug();
    const { file, course } = loadCourse(slug);
    const video = course.videos.find((v) => v.number === videoNumber);
    if (!video) throw new Error(`Video #${videoNumber} not found in ${slug}.`);
    if (noteText) {
      video.note = noteText === '_No response_' ? '' : noteText;
    }
    if (xFlagValue) {
      video.postUrl = validatePostUrl(xFlagValue);
    }
    course.lastUpdated = NOW_ISO;
    saveCourse(file, course);
    console.log(`Updated #${video.number}: ${video.title}`);
    if (video.postUrl) console.log(`X post: ${video.postUrl}`);
  } else if (cmd === 'post') {
    const videoNumber = Number(args[1]);
    const urlInput = args[2] || xFlagValue;
    if (!Number.isInteger(videoNumber) || videoNumber < 1 || !urlInput) {
      throw new Error('Usage: npm run study -- post <videoNumber> "<x-post-url>"');
    }
    const slug = process.env.COURSE_SLUG || resolveActiveSlug();
    const { file, course } = loadCourse(slug);
    const video = course.videos.find((v) => v.number === videoNumber);
    if (!video) throw new Error(`Video #${videoNumber} not found in ${slug}.`);
    video.postUrl = validatePostUrl(urlInput);
    course.lastUpdated = NOW_ISO;
    saveCourse(file, course);
    console.log(`Attached X post to #${video.number}: ${video.postUrl}`);
  } else if (cmd === 'complete') {
    const slug = args[1] || process.env.COURSE_SLUG || resolveActiveSlug();
    const { file, course } = loadCourse(slug);
    course.status = 'completed';
    course.completedAt = NOW_ISO;
    course.lastUpdated = NOW_ISO;
    saveCourse(file, course);
    console.log(`Marked ${slug} as completed.`);
    printSummary(course);
  } else if (cmd === 'add') {
    const slug = (args[1] || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
    const playlistId = extractPlaylistId(args[2]);
    if (!slug || !playlistId) {
      throw new Error('Usage: npm run study -- add <slug> "<youtube-playlist-url>"');
    }
    const targetFile = path.join(COURSES_DIR, `${slug}.json`);
    if (fs.existsSync(targetFile)) {
      throw new Error(`Course ${slug} already exists. Use "sync" instead.`);
    }
    const fetched = await fetchPlaylist(playlistId);
    const newCourse = {
      slug,
      title: fetched.title,
      channel: fetched.channel,
      playlistId: fetched.playlistId,
      playlistUrl: fetched.playlistUrl,
      status: 'active',
      startedAt: TODAY,
      completedAt: '',
      lastUpdated: NOW_ISO,
      currentVideoNumber: 0,
      videos: fetched.videos,
    };
    saveCourse(targetFile, newCourse);
    console.log(`Added course "${newCourse.title}" (${newCourse.videos.length} videos) -> ${slug}.json`);
  } else if (cmd === 'sync') {
    const slug = args[1] || resolveActiveSlug();
    const { file, course } = loadCourse(slug);
    const fetched = await fetchPlaylist(course.playlistId);
    const existingById = new Map(course.videos.map((v) => [v.id, v]));
    course.title = fetched.title;
    course.channel = fetched.channel;
    course.videos = fetched.videos.map((v) => {
      const old = existingById.get(v.id);
      return old
        ? {
            ...v,
            watched: old.watched,
            watchedAt: old.watchedAt || '',
            note: old.note || '',
            postUrl: old.postUrl || '',
          }
        : v;
    });
    course.lastUpdated = NOW_ISO;
    saveCourse(file, course);
    console.log(`Synced ${slug} (${course.videos.length} videos).`);
    printSummary(course);
  } else {
    throw new Error(
      `Unknown command: ${cmd}. Available: status | log <num> [note] [--x <url>] | note <num> <text> [--x <url>] | post <num> <url> | complete [slug] | add <slug> <url> | sync [slug]`
    );
  }
} catch (err) {
  console.error('Error:', err.message);
  process.exit(1);
}
