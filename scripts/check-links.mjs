import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

function markdownPages(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.')) return markdownPages(path);
    return entry.isFile() && extname(path) === '.md' ? [path] : [];
  });
}

const pages = markdownPages(root);
const graph = new Map();
const errors = [];

for (const page of pages) {
  const links = readFileSync(page, 'utf8').matchAll(/(?<!!)\[[^\]\n]+\]\(([^\s)]+)\)/g);
  const targets = new Set();

  for (const [, link] of links) {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(link)) continue;
    const target = resolve(page, '..', decodeURIComponent(link.split(/[?#]/, 1)[0]));
    const pathFromRoot = relative(root, target);

    if (pathFromRoot === '..' || pathFromRoot.startsWith('..' + sep) ||
        isAbsolute(pathFromRoot) || !existsSync(target)) {
      errors.push(relative(root, page) + ': invalid link ' + link);
    } else if (extname(target) === '.md') {
      targets.add(target);
    }
  }

  graph.set(page, targets);
}

const pending = [join(root, 'README.md')];
const reached = new Set();
while (pending.length) {
  const page = pending.pop();
  if (reached.has(page)) continue;
  reached.add(page);
  pending.push(...(graph.get(page) ?? []));
}

for (const page of pages) {
  if (!reached.has(page)) errors.push(relative(root, page) + ': unreachable from README.md');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Checked relative links and reachability for ' + pages.length + ' Markdown files.');
}
