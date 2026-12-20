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

test('node server.ts runs cleanly in Node v22 production mode without NODE_ENV and enforces security, redirects, and MCP hardening', async (t) => {
  const distIndexPath = path.resolve(ROOT, 'dist/index.html');
  if (!fs.existsSync(distIndexPath)) {
    if (process.env.CI || process.env.REQUIRE_HTTP_SMOKE === '1') {
      assert.fail('dist/index.html is missing; production HTTP smoke test cannot be skipped in CI/required mode');
    }
    t.skip('dist/index.html is not built yet; skipping live server.ts HTTP smoke test');
    return;
  }

  const assetsDir = path.resolve(ROOT, 'dist/assets');
  const hashedJsAsset = fs.existsSync(assetsDir)
    ? fs.readdirSync(assetsDir).find((file) => /\.[0-9a-zA-Z_-]{8,}\.js$/.test(file))
    : undefined;

  const port = 3997;
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    PORT: '8080',
    NGINX_PORT: '8080',
    DEFAULT_APP_PORT: String(port)
  };
  delete childEnv.NODE_ENV;
  delete childEnv.APP_PORT;
  delete childEnv.CSP_HEADER_VALUE;

  const child = spawn(process.execPath, ['server.ts'], {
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
    assert.ok(stdout.includes('portGuard: fallbackFromNgxMatch'), `Expected PORT===NGINX_PORT guard to trigger, got: ${stdout}`);

    const homeRes = await httpRequest({ port, path: '/' });
    assert.equal(homeRes.statusCode, 200);
    assert.ok((homeRes.headers['content-type'] ?? '').includes('text/html'));
    assert.ok(homeRes.body.includes('https://trpsikiyatri.com/'));
    assert.ok(
      typeof homeRes.headers['content-security-policy'] === 'string' &&
        homeRes.headers['content-security-policy'].includes("default-src 'self'"),
      'Production must emit enforced Content-Security-Policy'
    );
    assert.equal(homeRes.headers['content-security-policy-report-only'], undefined);
    assert.equal(
      homeRes.headers['strict-transport-security'],
      undefined,
      'Plain HTTP response must not emit HSTS'
    );

    const httpsHomeRes = await httpRequest({
      port,
      path: '/',
      headers: { Host: 'trpsikiyatri.com', 'X-Forwarded-Proto': 'https' }
    });
    assert.equal(httpsHomeRes.statusCode, 200);
    assert.equal(httpsHomeRes.headers['strict-transport-security'], 'max-age=31536000');

    const httpRedirectRes = await httpRequest({
      port,
      path: '/klinik',
      headers: { Host: 'psikiyatri.io', 'X-Forwarded-Proto': 'http' }
    });
    assert.equal(httpRedirectRes.statusCode, 301);
    assert.equal(httpRedirectRes.headers.location, 'https://psikiyatri.io/klinik');

    const legacyRedirectRes = await httpRequest({ port, path: '/bireysel/hastalik/depression' });
    assert.equal(legacyRedirectRes.statusCode, 301);
    assert.equal(legacyRedirectRes.headers.location, '/bireysel/hastalik/depresyon');

    const secondaryRes = await httpRequest({
      port,
      path: '/',
      headers: { Host: 'psikiyatri.io', 'X-Forwarded-Proto': 'https' }
    });
    assert.equal(secondaryRes.statusCode, 200);
    assert.ok(!secondaryRes.body.includes('noindex'));

    for (const aliasHost of [
      'trpsikiyatri.org',
      'www.trpsikiyatri.org',
      'trpsikiyatri.online',
      'www.trpsikiyatri.online'
    ]) {
      const aliasRedirectRes = await httpRequest({
        port,
        path: '/klinik/tanilar/mdd?ref=alias',
        headers: { Host: aliasHost, 'X-Forwarded-Proto': 'https' }
      });
      assert.equal(aliasRedirectRes.statusCode, 301, `${aliasHost} must return 301`);
      assert.equal(
        aliasRedirectRes.headers.location,
        'https://trpsikiyatri.com/klinik/tanilar/mdd?ref=alias',
        `${aliasHost} must redirect to https://trpsikiyatri.com preserving path and query`
      );
    }

    const googlebotRes = await httpRequest({
      port,
      path: '/bireysel',
      headers: { 'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' }
    });
    assert.equal(googlebotRes.statusCode, 200);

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

    const badHostMcpRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Host: 'evil-rebinding.example'
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 9, method: 'ping' })
    });
    assert.equal(badHostMcpRes.statusCode, 403);

    const badProtoMcpRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'MCP-Protocol-Version': '1999-01-01'
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 10, method: 'ping' })
    });
    assert.equal(badProtoMcpRes.statusCode, 400);

    const robotsRes = await httpRequest({ port, path: '/robots.txt' });
    assert.equal(robotsRes.statusCode, 200);
    assert.ok(!(robotsRes.headers['cache-control'] ?? '').includes('immutable'));

    if (hashedJsAsset) {
      const assetRes = await httpRequest({ port, path: `/assets/${hashedJsAsset}` });
      assert.equal(assetRes.statusCode, 200);
      assert.ok((assetRes.headers['cache-control'] ?? '').includes('immutable'));
    }

    const healthRes = await httpRequest({ port, path: '/health' });
    assert.equal(healthRes.statusCode, 200);
    const healthJson = JSON.parse(healthRes.body) as {
      status: string;
      routesLoaded: number;
      templateReady: boolean;
      artifactsReady: boolean;
      bundleAssetsReady: boolean;
    };
    assert.equal(healthJson.status, 'ok');
    assert.ok(healthJson.routesLoaded > 1000);
    assert.equal(healthJson.templateReady, true);
    assert.equal(healthJson.artifactsReady, true);
    assert.equal(healthJson.bundleAssetsReady, true);

    const mcpCardRes = await httpRequest({ port, path: '/.well-known/mcp/server-card.json' });
    assert.equal(mcpCardRes.statusCode, 200);
    const mcpCard = JSON.parse(mcpCardRes.body) as { capabilities: Record<string, unknown> };
    assert.equal('prompts' in mcpCard.capabilities, false, 'server-card.json must not declare unsupported prompts capability');

    const badOriginMcpRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://evil-rebinding.example'
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'ping' })
    });
    assert.equal(badOriginMcpRes.statusCode, 403);

    const initMcpRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://trpsikiyatri.com',
        'MCP-Protocol-Version': '2025-03-26'
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } })
    });
    assert.equal(initMcpRes.statusCode, 200);
    assert.equal(initMcpRes.headers['access-control-allow-origin'], 'https://trpsikiyatri.com');
    const initJson = JSON.parse(initMcpRes.body);
    assert.equal(initJson.result?.protocolVersion, '2025-03-26');
    assert.equal('prompts' in (initJson.result?.capabilities || {}), false);

    const notifMcpRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })
    });
    assert.equal(notifMcpRes.statusCode, 202);

    const resolveValidMcp = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 11,
        method: 'tools/call',
        params: {
          name: 'resolve_psychiatry_route',
          arguments: { portal: 'patient', targetId: 'belirtiler/what-is-mania', lang: 'tr' }
        }
      })
    });
    assert.equal(resolveValidMcp.statusCode, 200);
    const resolvedObj = JSON.parse(JSON.parse(resolveValidMcp.body).result.content[0].text) as {
      path: string;
      valid: boolean;
      indexable: boolean;
    };
    assert.equal(resolvedObj.path, '/bireysel/belirtiler/mani-nedir');
    assert.equal(resolvedObj.valid, true);
    assert.equal(resolvedObj.indexable, true);

    const resolveInvalidMcp = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 12,
        method: 'tools/call',
        params: {
          name: 'resolve_psychiatry_route',
          arguments: { portal: 'patient', targetId: 'nonexistent-route-xyz', lang: 'en' }
        }
      })
    });
    assert.equal(resolveInvalidMcp.statusCode, 200);
    assert.equal(JSON.parse(resolveInvalidMcp.body).error?.code, -32602);

    const searchMcpRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: {
          name: 'search_psychiatry_reference',
          arguments: { query: 'şizofreni', lang: 'tr' }
        }
      })
    });
    assert.equal(searchMcpRes.statusCode, 200);
    const searchPayload = JSON.parse(JSON.parse(searchMcpRes.body).result.content[0].text) as {
      matches: Array<{ url: string; title: string }>;
    };
    assert.ok(searchPayload.matches.length > 0);
    assert.ok(searchPayload.matches.some((m) => m.url.startsWith('https://trpsikiyatri.com/')));

    const draftExclusionRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: {
          name: 'search_psychiatry_reference',
          arguments: { query: 'Y-BOCS', lang: 'en' }
        }
      })
    });
    assert.equal(draftExclusionRes.statusCode, 200);
    const draftExclPayload = JSON.parse(JSON.parse(draftExclusionRes.body).result.content[0].text) as {
      matches: Array<{ url: string }>;
    };
    assert.equal(
      draftExclPayload.matches.some((m) => m.url.includes('/scales/ybocs')),
      false,
      'MCP search must exclude disabled reference-only scales'
    );

    const readRes = await httpRequest({
      port,
      path: '/mcp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 4,
        method: 'resources/read',
        params: { uri: 'https://trpsikiyatri.com/llms.txt' }
      })
    });
    assert.equal(readRes.statusCode, 200);
    assert.ok(JSON.parse(readRes.body).result?.contents?.[0]?.text?.includes('TRPsikiyatri'));

    // Bounded /mcp rate limiting must trigger 429 cleanly while leaving normal GET Googlebot routes 200
    let hitRateLimit = false;
    for (let i = 0; i < 65; i++) {
      const pingRes = await httpRequest({
        port,
        path: '/mcp',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 100 + i, method: 'ping' })
      });
      if (pingRes.statusCode === 429) {
        hitRateLimit = true;
        assert.ok(Boolean(pingRes.headers['retry-after']));
        break;
      }
    }
    assert.equal(hitRateLimit, true, 'Expected /mcp rate limiter to return HTTP 429 after burst threshold');

    const googlebotAfterLimit = await httpRequest({
      port,
      path: '/',
      headers: { 'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' }
    });
    assert.equal(googlebotAfterLimit.statusCode, 200);

    assert.equal(stderr.trim(), '', `Expected empty stderr on client 4xx/429 /mcp responses, got: ${stderr}`);

    const missingAssetRes = await httpRequest({ port, path: '/assets/nonexistent-bundle-abc123.js' });
    assert.equal(missingAssetRes.statusCode, 404);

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
