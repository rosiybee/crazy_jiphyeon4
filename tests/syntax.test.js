// 브라우저에서만 도는 파일(public/js, shared)은 서버 테스트가 실행하지 않으므로 문법만이라도 검사한다.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const dirs = ['public/js', 'shared', 'server'];
const files = dirs.flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => path.join(d, f)));

for (const f of files) {
  test('문법 검사: ' + f, () => {
    try { execFileSync(process.execPath, ['--check', path.join(root, f)], { stdio: 'pipe' }); }
    catch (e) { assert.fail(String(e.stderr || e.message)); }
  });
}
