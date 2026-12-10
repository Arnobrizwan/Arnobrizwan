// Renders github-metrics.svg from public GitHub data. No personal token needed.
import { readFile, writeFile } from 'node:fs/promises';

const USER = 'Arnobrizwan';
const OUT = 'github-metrics.svg';
const C = { cream: '#F4EFE6', paper: '#FBF8F2', line: '#DDD4C5', ink: '#1C1A17', ink2: '#3A3631', muted: '#6B655C', terra: '#C4532F', terraD: '#A8431F' };
const LEVELS = ['#ECE3D4', '#F1CDBE', '#E29A7C', '#C4532F', '#8F3516'];
const LANG = ['#C4532F', '#1C1A17', '#E29A7C', '#A8431F', '#8C8173', '#D9C7A8', '#5E564C'];
const headers = { 'User-Agent': 'profile-metrics', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const api = async (path) => {
  const r = await fetch(`https://api.github.com${path}`, { headers });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json();
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = (n) => Number(n).toLocaleString('en-US');
const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Dhaka' });

const user = await api(`/users/${USER}`);
let repos = [];
for (let page = 1; page < 10; page++) {
  const batch = await api(`/users/${USER}/repos?per_page=100&type=owner&page=${page}`);
  repos = repos.concat(batch);
  if (batch.length < 100) break;
}
const own = repos.filter((r) => !r.fork);
const stars = own.reduce((s, r) => s + r.stargazers_count, 0);
const langCount = {};
for (const r of own) if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
const langs = Object.entries(langCount).sort((a, b) => b[1] - a[1]);
const topLangs = langs.slice(0, 6);
const otherLang = langs.slice(6).reduce((s, [, n]) => s + n, 0);
if (otherLang) topLangs.push(['Other', otherLang]);
const langTotal = topLangs.reduce((s, [, n]) => s + n, 0);

const search = async (q) => (await api(`/search/issues?q=${encodeURIComponent(q)}&per_page=1`)).total_count;
const orcaMerged = await search(`is:pr author:${USER} repo:stablyai/orca is:merged`);
const orcaOpen = await search(`is:pr author:${USER} repo:stablyai/orca is:open`);
// Fixes the maintainer landed on main with a Co-authored-by credit.
const orcaCoauthored = (await api(`/search/commits?q=${encodeURIComponent(`repo:stablyai/orca ${USER}`)}&per_page=1`)).total_count;
const orcaOnMain = orcaMerged + orcaCoauthored;

// Public contribution calendar (same data as the profile graph).
const html = await (await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'User-Agent': 'profile-metrics' } })).text();
const cells = [...html.matchAll(/<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)].map((m) => {
  const tag = m[0];
  return { date: m[1], level: Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0), id: tag.match(/id="([^"]+)"/)?.[1] };
}).sort((a, b) => a.date.localeCompare(b.date));
const counts = {};
for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
  const n = m[2].match(/^(\d[\d,]*) contribution/);
  counts[m[1]] = n ? Number(n[1].replace(/,/g, '')) : 0;
}
const totalYear = Number(html.replace(/\s+/g, ' ').match(/([\d,]+) contributions? in the last year/)?.[1].replace(/,/g, '') ?? 0);
let streak = 0;
for (let i = cells.length - 1; i >= 0; i--) {
  const n = counts[cells[i].id] ?? (cells[i].level ? 1 : 0);
  if (n > 0) streak++; else if (i === cells.length - 1) continue; else break;
}
const activeDays = cells.filter((c) => (counts[c.id] ?? c.level) > 0).length;
let longest = 0, run = 0;
for (const c of cells) { if ((counts[c.id] ?? c.level) > 0) { run++; longest = Math.max(longest, run); } else run = 0; }

// Recent public activity.
const events = await api(`/users/${USER}/events/public?per_page=60`);
const acts = [];
for (const e of events) {
  const repo = e.repo.name;
  if (e.type === 'PullRequestEvent') {
    const pr = e.payload.pull_request; const a = e.payload.action;
    if (a === 'closed' && pr?.merged) acts.push(['Merged', `PR #${pr.number} in ${repo}`, e.created_at]);
    else if (a === 'opened') acts.push(['Opened', `PR #${pr.number} in ${repo}`, e.created_at]);
  } else if (e.type === 'PushEvent') {
    const n = e.payload.size ?? e.payload.commits?.length ?? 0;
    if (n) acts.push(['Pushed', `${n} commit${n === 1 ? '' : 's'} to ${repo}`, e.created_at]);
  } else if (e.type === 'CreateEvent' && e.payload.ref_type === 'repository') acts.push(['Created', repo, e.created_at]);
  else if (e.type === 'IssuesEvent' && e.payload.action === 'opened') acts.push(['Opened', `issue #${e.payload.issue.number} in ${repo}`, e.created_at]);
  else if (e.type === 'ReleaseEvent') acts.push(['Released', `${e.payload.release.tag_name} in ${repo}`, e.created_at]);
}
const seen = new Set();
const recent = acts.filter(([v, t]) => { const k = v + t; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 5);
const recentRepos = own.filter((r) => r.pushed_at).sort((a, b) => b.pushed_at.localeCompare(a.pushed_at)).slice(0, 4);

// ---------- SVG ----------
const W = 880, H = 650, F = "font-family=\"'Inter','SF Pro Display',-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif\"";
const S = F;
const parts = [];
parts.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">`);
parts.push(`<title id="t">${USER} GitHub metrics</title><desc id="d">${fmt(totalYear)} contributions in the last year, ${activeDays} active days, ${user.public_repos} public repositories, ${orcaOnMain} fixes on the Orca main branch (${orcaMerged} merged pull requests, ${orcaCoauthored} co-authored).</desc>`);
parts.push(`<style>@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes pop{from{opacity:0}to{opacity:1}}.art{animation:float 4.5s ease-in-out infinite}.tile{animation:rise .7s cubic-bezier(.16,1,.3,1) both}.cell{animation:pop .5s ease-out both}.row{animation:rise .6s cubic-bezier(.16,1,.3,1) both}@media (prefers-reduced-motion:reduce){.art,.tile,.cell,.row{animation:none}}</style>`);
parts.push(`<rect width="${W}" height="${H}" rx="18" fill="${C.cream}"/><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${C.line}"/>`);
// Header
parts.push(`<text x="32" y="44" ${F} font-size="11" font-weight="600" letter-spacing="2.4" fill="${C.terraD}">GITHUB METRICS</text>`);
parts.push(`<text x="32" y="76" ${S} font-size="30" font-weight="500" letter-spacing="-0.6" fill="${C.ink}">${esc(user.name || USER)}</text>`);
parts.push(`<text x="32" y="104" ${F} font-size="13.5" fill="${C.muted}">@${USER} · on GitHub since ${new Date(user.created_at).getFullYear()}</text>`);
const art = (await readFile(new URL('./art-3d.jpg', import.meta.url))).toString('base64');
parts.push(`<defs><radialGradient id="fade" cx="50%" cy="50%" r="50%"><stop offset="62%" stop-color="#fff"/><stop offset="100%" stop-color="#000"/></radialGradient><mask id="artMask"><rect x="${W - 200}" y="6" width="166" height="134" fill="url(#fade)"/></mask></defs>`);
parts.push(`<image href="data:image/jpeg;base64,${art}" xlink:href="data:image/jpeg;base64,${art}" x="${W - 200}" y="6" width="166" height="134" preserveAspectRatio="xMidYMid slice" mask="url(#artMask)" class="art"/>`);
parts.push('<g transform="translate(0,46)">');
// Stat tiles
const tiles = [[fmt(totalYear), 'contributions, 1 year'], [String(activeDays), 'active days'], [String(user.public_repos), 'public repos'], [String(orcaOnMain), 'Orca fixes on main']];
const tw = (W - 64 - 3 * 12) / 4;
tiles.forEach(([v, l], i) => {
  const x = 32 + i * (tw + 12);
  parts.push(`<g class="tile" style="animation-delay:${i * 60}ms">`);
  parts.push(`<rect x="${x}" y="96" width="${tw}" height="74" rx="12" fill="${C.paper}" stroke="${C.line}"/>`);
  parts.push(`<text x="${x + 16}" y="132" ${S} font-size="27" font-weight="400" letter-spacing="-0.6" fill="${i === 3 ? C.terra : C.ink}">${esc(v)}</text>`);
  parts.push(`<text x="${x + 16}" y="155" ${F} font-size="11.5" fill="${C.muted}">${esc(l)}</text>`);
  parts.push('</g>');
});
// Calendar
parts.push(`<text x="32" y="206" ${F} font-size="13.5" font-weight="500" fill="${C.ink}">Contribution calendar</text>`);
if (cells.length) {
  const first = new Date(cells[0].date + 'T00:00:00Z');
  const startDow = first.getUTCDay();
  const size = 11, gap = 3;
  cells.forEach((c, i) => {
    const idx = i + startDow, col = Math.floor(idx / 7), row = idx % 7;
    parts.push(`<rect x="${(32 + col * (size + gap)).toFixed(1)}" y="${(220 + row * (size + gap)).toFixed(1)}" width="${size}" height="${size}" rx="2" fill="${LEVELS[c.level] || LEVELS[0]}" class="cell" style="animation-delay:${200 + col * 6}ms"/>`);
  });
  let lastMonth = '';
  cells.forEach((c, i) => {
    const idx = i + startDow, col = Math.floor(idx / 7);
    const m = new Date(c.date + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
    if (idx % 7 === 0 && m !== lastMonth && col < 52) { lastMonth = m; parts.push(`<text x="${(32 + col * (size + gap)).toFixed(1)}" y="336" ${F} font-size="10" fill="${C.muted}">${m}</text>`); }
  });
}
parts.push(`<text x="${W - 32 - 5 * 13 - 34}" y="336" text-anchor="end" ${F} font-size="9.5" fill="${C.muted}">Less</text>`);
LEVELS.forEach((col, i) => parts.push(`<rect x="${W - 32 - 5 * 13 - 28 + i * 13}" y="327" width="10" height="10" rx="2" fill="${col}"/>`));
parts.push(`<text x="${W - 32}" y="336" text-anchor="end" ${F} font-size="9.5" fill="${C.muted}">More</text>`);
// Languages
const lx = 32, ly = 372, lw = 380;
parts.push(`<text x="${lx}" y="${ly}" ${F} font-size="13.5" font-weight="500" fill="${C.ink}">Languages <tspan font-weight="400" fill="${C.muted}">by repository</tspan></text>`);
let cx = lx;
topLangs.forEach(([, n], i) => { const w = (n / langTotal) * lw; parts.push(`<rect x="${cx.toFixed(1)}" y="${ly + 14}" width="${Math.max(w - 2, 1).toFixed(1)}" height="10" rx="3" fill="${LANG[i]}"/>`); cx += w; });
topLangs.forEach(([name, n], i) => {
  const x = lx + (i % 2) * 190, y = ly + 50 + Math.floor(i / 2) * 22;
  parts.push(`<circle cx="${x + 5}" cy="${y - 4}" r="4.5" fill="${LANG[i]}"/><text x="${x + 16}" y="${y}" ${F} font-size="12" fill="${C.ink2}">${esc(name)} <tspan fill="${C.muted}">${Math.round((n / langTotal) * 100)}%</tspan></text>`);
});
// Recent activity
const ax = 456;
parts.push(`<text x="${ax}" y="${ly}" ${F} font-size="13.5" font-weight="500" fill="${C.ink}">Recent activity</text>`);
const rows = recent.length ? recent : recentRepos.map((r) => ['Updated', r.full_name, r.pushed_at]);
rows.slice(0, 5).forEach(([verb, text, when], i) => {
  const y = ly + 30 + i * 30;
  parts.push(`<g class="row" style="animation-delay:${300 + i * 60}ms">`);
  const t = text.length > 44 ? text.slice(0, 43) + '…' : text;
  parts.push(`<rect x="${ax}" y="${y - 15}" width="${W - 32 - ax}" height="24" rx="7" fill="${C.paper}" stroke="${C.line}"/>`);
  parts.push(`<text x="${ax + 12}" y="${y + 1}" ${F} font-size="11.5" fill="${C.ink2}"><tspan font-weight="500" fill="${verb === 'Merged' ? C.terra : C.terraD}">${esc(verb)}</tspan> ${esc(t)}</text>`);
  parts.push(`<text x="${W - 44}" y="${y + 1}" text-anchor="end" ${F} font-size="11" fill="${C.muted}">${day(when)}</text>`);
  parts.push('</g>');
});
parts.push('</g>');
// Footer
const updated = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Dhaka' });
parts.push(`<line x1="32" y1="${H - 44}" x2="${W - 32}" y2="${H - 44}" stroke="${C.line}"/>`);
parts.push(`<text x="32" y="${H - 20}" ${F} font-size="11" fill="${C.muted}">Public data from the GitHub API · refreshed daily by GitHub Actions</text>`);
parts.push(`<text x="${W - 32}" y="${H - 20}" text-anchor="end" ${F} font-size="11" fill="${C.muted}">Updated ${updated}</text>`);
parts.push('</svg>');
await writeFile(OUT, parts.join('\n') + '\n');
console.log(JSON.stringify({ totalYear, streak, longest, orcaOnMain, orcaCoauthored, activeDays, repos: user.public_repos, stars, orcaMerged, orcaOpen, langs: topLangs, recent: rows.length, cells: cells.length }));
