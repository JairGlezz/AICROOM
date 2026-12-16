import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { build } from 'esbuild';

function testFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return testFiles(path);
    return /\.test\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

const entryPoints = testFiles('tests');
if (entryPoints.length === 0) throw new Error('No se encontraron pruebas.');

await build({
  entryPoints: entryPoints.map((file) => resolve(file).split(sep).join('/')),
  outdir: '.tmp-tests',
  outbase: 'tests',
  outExtension: { '.js': '.cjs' },
  bundle: true,
  platform: 'node',
  jsx: 'automatic',
  loader: { '.png': 'dataurl', '.jpeg': 'dataurl', '.jpg': 'dataurl', '.svg': 'dataurl' },
  logLevel: 'error',
});

const files = entryPoints.map((file) => join('.tmp-tests', file.slice('tests/'.length).replace(/\.tsx?$/, '.cjs')));
const result = spawnSync(process.execPath, ['--test', ...files], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
