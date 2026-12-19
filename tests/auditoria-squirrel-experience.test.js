import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const pre=fs.readFileSync('scripts/prerender-head.js','utf8');
test('auditoria squirrel experience',()=>{
 for(const t of ['Discografia e Lançamentos Musicais','Ethos e Valores do Ecossistema']) assert.ok(pre.includes(t),t);
 for(const m of pre.matchAll(/description: "([^"]+)"/g)) assert.ok(m[1].length>=120,m[1]);
 assert.ok(pre.includes('<main id="conteudo"><h1>'));
 assert.ok(pre.includes('/PoliticaPrivacidade'));
 assert.ok(fs.readFileSync('public/llms.txt','utf8').includes('](https://'));
 assert.ok(fs.existsSync('public/.well-known/security.txt'));
 assert.ok(!fs.readFileSync('src/Layout.jsx','utf8').includes('Discografia completa de Tony'));
});
