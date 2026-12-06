// 跨进程构建锁：build-output 与 seo-geo 两个测试文件各带 before() 构建，
// node --test 并行跑文件时会互相踩 dist（一个在构建、另一个在读，读到半成品）。
// 用原子 mkdir 抢锁；抢到锁的进程判断 dist 是否新鲜（marker 时间晚于全部源码），
// 不新鲜才构建并写 marker；没抢到的等锁释放后再判断。零依赖。
// marker 放 node_modules（构建不碰它，git 不收它）；锁目录超时 10 分钟算 stale。
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const LOCK_DIR = join(ROOT, '.test-build.lock');
const MARKER = join(ROOT, 'node_modules', '.test-build-marker');

function maxMtime(dir: string): number {
  let max = 0;
  if (!existsSync(dir)) return 0;
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (entry === 'node_modules' || entry === '.git') continue;
      max = Math.max(max, maxMtime(p));
    } else {
      max = Math.max(max, st.mtimeMs);
    }
  }
  return max;
}

function sleep(ms: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function acquireLock(): void {
  const deadline = Date.now() + 180000;
  while (true) {
    try {
      mkdirSync(LOCK_DIR);
      return;
    } catch {
      // 锁已存在：超过 10 分钟没动静当 stale 锁清掉（持有进程可能被杀了）。
      try {
        if (Date.now() - statSync(LOCK_DIR).mtimeMs > 600000) rmdirSync(LOCK_DIR);
      } catch {
        // 锁刚被别人清掉或释放，重试即可。
      }
      if (Date.now() > deadline) throw new Error('test build lock timeout');
      sleep(200);
    }
  }
}

export function ensureBuilt(): void {
  acquireLock();
  try {
    const markerMtime = existsSync(MARKER) ? statSync(MARKER).mtimeMs : 0;
    const srcMtime = Math.max(
      maxMtime(join(ROOT, 'src')),
      maxMtime(join(ROOT, 'tests')),
      maxMtime(join(ROOT, 'public')),
      maxMtime(join(ROOT, 'vendor')),
      statSync(join(ROOT, 'package.json')).mtimeMs,
      statSync(join(ROOT, 'astro.config.ts')).mtimeMs
    );
    if (markerMtime > srcMtime && existsSync(join(ROOT, 'dist', 'index.html'))) return;
    execSync('npm run build', { cwd: ROOT, stdio: 'pipe', timeout: 180000 });
    writeFileSync(MARKER, String(Date.now()));
  } finally {
    rmdirSync(LOCK_DIR);
  }
}
