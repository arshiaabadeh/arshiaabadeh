// Real GitHub numbers -> data/telemetry.json
// GraphQL when GITHUB_TOKEN is set (the Action), public pages otherwise (local runs).
import { mkdirSync, writeFileSync } from 'node:fs';
import { USER } from '../src/config.mjs';

const token = process.env.GITHUB_TOKEN;

async function get(url, init = {}) {
  const r = await fetch(url, { ...init, headers: { 'User-Agent': 'profile-telemetry', ...(token && { Authorization: `Bearer ${token}` }) } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
}
const api = async (path) => (await get(`https://api.github.com/${path}`)).json();

async function viaGraphQL() {
  const query = `query($u:String!){user(login:$u){
    pullRequests{totalCount} issues{totalCount}
    contributionsCollection{totalCommitContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}
    repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false){nodes{stargazerCount languages(first:20){edges{size node{name}}}}}}}`;
  const { data, errors } = await (await get('https://api.github.com/graphql', { method: 'POST', body: JSON.stringify({ query, variables: { u: USER } }) })).json();
  if (errors || !data?.user) throw new Error(`GraphQL: ${JSON.stringify(errors ?? 'user not found')}`);
  const u = data.user, cc = u.contributionsCollection, langs = {};
  for (const r of u.repositories.nodes) for (const e of r.languages.edges) langs[e.node.name] = (langs[e.node.name] ?? 0) + e.size;
  return {
    commits: cc.totalCommitContributions, prs: u.pullRequests.totalCount, issues: u.issues.totalCount,
    stars: u.repositories.nodes.reduce((s, r) => s + r.stargazerCount, 0),
    total: cc.contributionCalendar.totalContributions, langs,
    days: cc.contributionCalendar.weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))),
  };
}

async function viaPublicPages() {
  const html = await (await get(`https://github.com/users/${USER}/contributions`)).text();
  const tips = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g)]
    .map(([, id, n]) => [id, n === 'No' ? 0 : +n.replace(/,/g, '')]));
  const days = [...html.matchAll(/<td[^>]*data-date="([^"]+)"[^>]*\bid="([^"]+)"/g)]
    .map(([, date, id]) => ({ date, count: tips[id] ?? 0 })).sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 300) throw new Error('contribution calendar could not be parsed');

  const repos = (await api(`users/${USER}/repos?per_page=100&type=owner`)).filter((r) => !r.fork), langs = {};
  for (const r of repos) for (const [k, v] of Object.entries(await api(`repos/${r.full_name}/languages`))) langs[k] = (langs[k] ?? 0) + v;
  const count = async (kind, q) => (await api(`search/${kind}?per_page=1&q=${q}`)).total_count;
  return {
    commits: await count('commits', `author:${USER}+author-date:>=${days[0].date}`),
    prs: await count('issues', `author:${USER}+type:pr`), issues: await count('issues', `author:${USER}+type:issue`),
    stars: repos.reduce((s, r) => s + r.stargazers_count, 0),
    total: days.reduce((s, d) => s + d.count, 0), langs, days,
  };
}

function streaks(days) {
  let longest = 0, run = 0;
  for (const d of days) { run = d.count ? run + 1 : 0; longest = Math.max(longest, run); }
  let end = days.length - 1;
  if (!days[end].count) end--; // today is not over yet
  let start = end;
  while (start >= 0 && days[start].count) start--;
  const current = end - start;
  return { longest, current, currentStart: current ? days[start + 1].date : null, currentEnd: current ? days[end].date : null };
}

const { langs, days, ...totals } = await (token ? viaGraphQL() : viaPublicPages());
const weeks = [];
for (const d of days) {
  if (!weeks.length || new Date(`${d.date}T00:00Z`).getUTCDay() === 0) weeks.push([]);
  weeks.at(-1).push(d);
}
const bytes = Object.values(langs).reduce((a, b) => a + b, 0);
const languages = Object.entries(langs).sort((a, b) => b[1] - a[1])
  .map(([name, v]) => ({ name, pct: Math.round((v / bytes) * 100) })).filter((l) => l.pct);

const out = { synced: new Date().toISOString().slice(0, 10), ...totals, streak: streaks(days), languages, weeks };
mkdirSync('data', { recursive: true });
writeFileSync('data/telemetry.json', JSON.stringify(out) + '\n');
console.log({ ...out, weeks: weeks.length });
