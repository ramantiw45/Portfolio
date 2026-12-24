import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const COURSES_DIR = path.resolve(process.cwd(), 'src/data/courses');

function getActiveCourse() {
  if (!fs.existsSync(COURSES_DIR)) return null;
  const files = fs.readdirSync(COURSES_DIR).filter((f) => f.endsWith('.json'));
  for (const f of files) {
    const c = JSON.parse(fs.readFileSync(path.join(COURSES_DIR, f), 'utf8'));
    if (c.status === 'active') return c;
  }
  return null;
}

function runStudyScript(args) {
  execFileSync('node', ['scripts/study-log.mjs', ...args], { stdio: 'inherit' });
}

async function askPush(rl) {
  const ans = (await rl.question('\nPush to GitHub now to update the live site? (y/n): '))
    .trim()
    .toLowerCase();
  if (ans !== 'y' && ans !== 'yes') {
    console.log('Saved locally. Run again or push later when ready.\n');
    return;
  }
  try {
    execFileSync('git', ['add', 'src/data/courses/'], { stdio: 'inherit' });
    execFileSync('git', ['commit', '-m', 'chore(learning): update study log'], { stdio: 'inherit' });
    execFileSync('git', ['push', 'origin', 'main'], { stdio: 'inherit' });
    console.log('\nPushed! GitHub Pages will update shortly at https://ramantiw45.github.io/Portfolio/MyUpdates/\n');
  } catch (err) {
    console.error('\nCould not push automatically. Check git status/connection and try again.\n');
  }
}

const rl = readline.createInterface({ input, output });

try {
  console.log('\n========================================');
  console.log('  Raman Tiwari — Portfolio Study Logger ');
  console.log('========================================\n');

  const active = getActiveCourse();
  if (active) {
    const watched = active.videos.filter((v) => v.watched).length;
    const nextVid = active.videos.find((v) => !v.watched);
    console.log(`Active course: ${active.title} (${watched}/${active.videos.length} watched)`);
    if (nextVid) console.log(`Next unwatched: #${nextVid.number} — ${nextVid.title}`);
  } else {
    console.log('No active course found.');
  }

  console.log('\nChoose an action:');
  console.log('  1. Log a new completed video');
  console.log('  2. Add or update a note on a video');
  console.log('  3. Attach or update an X post link');
  console.log('  4. Show course status');
  console.log('  5. Mark active course as completed');
  console.log('  6. Start a new course (YouTube playlist)');
  console.log('  0. Exit\n');

  const choice = (await rl.question('Enter number (0-6): ')).trim();
  console.log('');

  let changed = false;

  if (choice === '1') {
    const nextDefault = active ? active.videos.find((v) => !v.watched)?.number : '';
    const promptText = nextDefault ? `Video number [${nextDefault}]: ` : 'Video number: ';
    const numInput = (await rl.question(promptText)).trim() || String(nextDefault || '');
    const note = (await rl.question('What did you learn? (optional, Enter to skip): ')).trim();
    const xUrl = (await rl.question('X post link? (optional, Enter to skip): ')).trim();

    const args = ['log', numInput];
    if (note) args.push(note);
    if (xUrl) args.push('--x', xUrl);
    runStudyScript(args);
    changed = true;
  } else if (choice === '2') {
    const numInput = (await rl.question('Video number: ')).trim();
    const note = (await rl.question('Note / takeaway: ')).trim();
    const xUrl = (await rl.question('X post link? (optional, Enter to skip): ')).trim();

    const args = ['note', numInput, note];
    if (xUrl) args.push('--x', xUrl);
    runStudyScript(args);
    changed = true;
  } else if (choice === '3') {
    const numInput = (await rl.question('Video number: ')).trim();
    const xUrl = (await rl.question('X post link: ')).trim();
    runStudyScript(['post', numInput, xUrl]);
    changed = true;
  } else if (choice === '4') {
    runStudyScript(['status']);
  } else if (choice === '5') {
    const confirm = (await rl.question('Mark active course as completed? (y/n): ')).trim().toLowerCase();
    if (confirm === 'y' || confirm === 'yes') {
      runStudyScript(['complete']);
      changed = true;
    } else {
      console.log('Cancelled.');
    }
  } else if (choice === '6') {
    const slug = (await rl.question('Short URL slug (e.g. spring-boot): ')).trim();
    const url = (await rl.question('YouTube playlist URL: ')).trim();
    runStudyScript(['add', slug, url]);
    changed = true;
  } else if (choice === '0') {
    console.log('Bye!');
  } else {
    console.log('Invalid choice.');
  }

  if (changed) {
    await askPush(rl);
  }
} catch (err) {
  console.error('\nFailed:', err.message);
} finally {
  rl.close();
}
