import { readFile, writeFile } from 'node:fs/promises';

const username = 'ShreyansTiware';
const token = process.env.GH_TOKEN;
if (!token) throw new Error('GH_TOKEN is required. Use the workflow token.');
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'User-Agent': 'profile-stats',
};
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { ...headers, ...options.headers }, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}. Existing stats were preserved.`);
  return response.json();
}
const user = await request(`https://api.github.com/users/${username}`);
const repos = [];
for (let page = 1; ; page++) {
  const batch = await request(`https://api.github.com/users/${username}/repos?type=owner&per_page=100&page=${page}`);
  if (!Array.isArray(batch)) throw new Error('Invalid repository response');
  repos.push(...batch);
  if (batch.length < 100) break;
}
const graph = await request('https://api.github.com/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: 'query($login:String!){user(login:$login){contributionsCollection{startedAt endedAt totalCommitContributions}}}',
    variables: { login: username },
  }),
});
if (graph.errors || !graph.data?.user) throw new Error('Contribution query failed. Existing stats were preserved.');
const contributions = graph.data.user.contributionsCollection;
const commits = contributions.totalCommitContributions;
const stars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
for (const value of [repos.length, stars, commits, user.followers]) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid count');
}
const date = value => new Date(value).toISOString().slice(0, 10);
const block = `<!-- STATS:START -->
| Public repos | Stars received | Commit contributions (past year) | Followers |
| ---: | ---: | ---: | ---: |
| ${repos.length} | ${stars} | ${commits} | ${user.followers} |

Updated ${date(Date.now())} UTC. Commit window ${date(contributions.startedAt)} to ${date(contributions.endedAt)}.
<!-- STATS:END -->`;
const file = new URL('../README.md', import.meta.url);
const readme = await readFile(file, 'utf8');
const marker = /<!-- STATS:START -->[\s\S]*?<!-- STATS:END -->/g;
if ([...readme.matchAll(marker)].length !== 1) throw new Error('Expected exactly one stats block');
await writeFile(file, readme.replace(marker, () => block));
console.log('Updated profile statistics successfully.');
