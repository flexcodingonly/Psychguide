import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { normalizeSearchText } from '../src/utils/searchNormalization';

const ROOT = process.cwd();

test('all 3D experimental scenes declare explicit useEffect dependency arrays', () => {
  const experimentalDir = path.resolve(ROOT, 'src/components/experimental');
  const sceneFiles = fs
    .readdirSync(experimentalDir)
    .filter((file) => file.endsWith('3DScene.tsx'));

  assert.equal(sceneFiles.length, 10);

  for (const file of sceneFiles) {
    const content = fs.readFileSync(path.resolve(experimentalDir, file), 'utf-8');
    // Match `useEffect(() => { ... });` without a dependency array before the closing `)`
    // We check every `useEffect(` block by counting parens to ensure 2 arguments (callback + deps array).
    let idx = 0;
    while ((idx = content.indexOf('useEffect(', idx)) !== -1) {
      let depth = 0;
      let i = idx + 'useEffect'.length;
      let topLevelCommaFound = false;
      let inSingle = false;
      let inDouble = false;
      let inTemplate = false;
      let inLineComment = false;
      let inBlockComment = false;

      for (; i < content.length; i++) {
        const ch = content[i];
        const next = content[i + 1];
        const prev = content[i - 1];

        if (inLineComment) {
          if (ch === '\n') inLineComment = false;
          continue;
        }
        if (inBlockComment) {
          if (ch === '*' && next === '/') {
            inBlockComment = false;
            i++;
          }
          continue;
        }
        if (inSingle) {
          if (ch === "'" && prev !== '\\') inSingle = false;
          continue;
        }
        if (inDouble) {
          if (ch === '"' && prev !== '\\') inDouble = false;
          continue;
        }
        if (inTemplate) {
          if (ch === '`' && prev !== '\\') inTemplate = false;
          continue;
        }

        if (ch === '/' && next === '/') {
          inLineComment = true;
          i++;
          continue;
        }
        if (ch === '/' && next === '*') {
          inBlockComment = true;
          i++;
          continue;
        }
        if (ch === "'") {
          inSingle = true;
          continue;
        }
        if (ch === '"') {
          inDouble = true;
          continue;
        }
        if (ch === '`') {
          inTemplate = true;
          continue;
        }

        if (ch === '(' || ch === '{' || ch === '[') {
          depth++;
        } else if (ch === ')' || ch === '}' || ch === ']') {
          depth--;
          if (depth === 0 && ch === ')') {
            break;
          }
        } else if (ch === ',' && depth === 1) {
          topLevelCommaFound = true;
        }
      }

      assert.equal(
        topLevelCommaFound,
        true,
        `${file} contains a useEffect() call at offset ${idx} without a dependency array`
      );
      idx = i + 1;
    }
  }
});

test('normalizeSearchText handles Turkish dotted/dotless I and clinical diacritics accurately', () => {
  assert.ok(normalizeSearchText('İki Uçlu Bozukluk').includes(normalizeSearchText('iki')));
  assert.ok(normalizeSearchText('İMİPRAMİN').includes(normalizeSearchText('imipramin')));
  assert.ok(normalizeSearchText('Şizofreni').includes(normalizeSearchText('sizofreni')));
  assert.ok(normalizeSearchText('İntihar Riski').includes(normalizeSearchText('intihar')));
  assert.ok(normalizeSearchText('Işık Tedavisi').includes(normalizeSearchText('isik')));
});

test('clinical components enforce MoCA integer validation, safe clipboard handling, and normalized search', () => {
  const calcSource = fs.readFileSync(
    path.resolve(ROOT, 'src/components/NeuropsychCalculators.tsx'),
    'utf-8'
  );
  assert.ok(
    calcSource.includes('!Number.isInteger(mocaInput)'),
    'NeuropsychCalculators must reject decimal MoCA inputs'
  );

  const researchSource = fs.readFileSync(
    path.resolve(ROOT, 'src/components/ResearchHubView.tsx'),
    'utf-8'
  );
  assert.ok(researchSource.includes('copyToClipboard('));
  assert.ok(!researchSource.includes('navigator.clipboard.writeText'));
  assert.ok(researchSource.includes('clearTimeout(copyTimerRef.current)'));
  assert.ok(researchSource.includes('normalizeSearchText'));

  for (const file of [
    'src/components/DisordersView.tsx',
    'src/components/MedicationsView.tsx',
    'src/components/ScalesView.tsx',
    'src/components/DrugInteractionChecker.tsx'
  ]) {
    const src = fs.readFileSync(path.resolve(ROOT, file), 'utf-8');
    assert.ok(src.includes('normalizeSearchText'), `${file} should use normalizeSearchText`);
  }
});

function httpRequest(options: {
  port: number;
  path: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string;
}): Promise<{ statusCode: number; headers: http.IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: options.port,
        path: options.path,
        method: options.method ?? 'GET',
        headers: options.headers
      },
      (res) => {
        let data = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode ?? 0,
            headers: res.headers,
            body: data
          });
        });
      }
    );
    req.on('error', reject);
    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
}

test('node server.ts runs cleanly in Node v22 production mode without NODE_ENV and handles errors safely', async (t) => {
  const distIndexPath = path.resolve(ROOT, 'dist/index.html');
  if (!fs.existsSync(distIndexPath)) {
    t.skip('dist/index.html is not built yet; skipping live server.ts HTTP smoke test');
    return;
  }

  const assetsDir = path.resolve(ROOT, 'dist/assets');
  const hashedJsAsset = fs.existsSync(assetsDir)
    ? fs.readdirSync(assetsDir).find((file) => /\.[0-9a-zA-Z_-]{8,}\.js$/.test(file))
    : undefined;

  const port = 3997;
  const childEnv: NodeJS.ProcessEnv = { ...process.env };
  delete childEnv.NODE_ENV;

  const child = spawn(process.execPath, ['server.ts', `--port=${port}`], {
    cwd: ROOT,
    env: childEnv,
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (chunk) => {
    stdout += String(chunk);
  });
  child.stderr.on('data', (chunk) => {
    stderr += String(chunk);
  });

  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error(`server.ts did not become ready. stdout=${stdout} stderr=${stderr}`));
      }, 8000);

      const checkOutput = () => {
        if (stdout.includes(`:${port}`)) {
          clearTimeout(timeout);
          resolve();
        }
      };
      child.stdout.on('data', checkOutput);
      child.once('exit', (code) => {
        clearTimeout(timeout);
        reject(new Error(`server.ts exited prematurely (${code}). stderr=${stderr}`));
      });
    });

    assert.ok(stdout.includes('mode: production'), `Expected production auto-detection, got: ${stdout}`);

    const homeRes = await httpRequest({ port, path: '/' });
    assert.equal(homeRes.statusCode, 200);
    assert.ok((homeRes.headers['content-type'] ?? '').includes('text/html'));
    assert.ok(homeRes.body.includes('https://trpsikiyatri.com/'));

    const secondaryRes = await httpRequest({
      port,
      path: '/',
      headers: { Host: 'psikiyatri.io' }
    });
    assert.equal(secondaryRes.statusCode, 200);
    assert.ok(!secondaryRes.body.includes('noindex'));

    const badMcpRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"jsonrpc":'
    });
    assert.equal(badMcpRes.statusCode, 400);
    assert.ok((badMcpRes.headers['content-type'] ?? '').includes('application/json'));
    const parsedMcpErr = JSON.parse(badMcpRes.body);
    assert.equal(parsedMcpErr.error?.code, -32700);
    assert.equal(stderr.trim(), '', `Expected empty stderr on malformed /mcp JSON, got: ${stderr}`);

    const robotsRes = await httpRequest({ port, path: '/robots.txt' });
    assert.equal(robotsRes.statusCode, 200);
    assert.ok(!(robotsRes.headers['cache-control'] ?? '').includes('immutable'));

    if (hashedJsAsset) {
      const assetRes = await httpRequest({ port, path: `/assets/${hashedJsAsset}` });
      assert.equal(assetRes.statusCode, 200);
      assert.ok((assetRes.headers['cache-control'] ?? '').includes('immutable'));
    }

    const notFoundRes = await httpRequest({ port, path: '/bilinmeyen-rotasyon-404' });
    assert.equal(notFoundRes.statusCode, 404);

    const sensitiveRes = await httpRequest({ port, path: '/.env' });
    assert.equal(sensitiveRes.statusCode, 404);

    const exitPromise = new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve) => {
      child.once('exit', (code, signal) => resolve({ code, signal }));
    });
    child.kill('SIGTERM');
    const exitResult = await exitPromise;
    assert.equal(exitResult.code, 0);
    assert.equal(exitResult.signal, null);
  } finally {
    if (!child.killed && child.exitCode === null) {
      child.kill('SIGKILL');
    }
  }
});
