const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
test('el script integrado compila sin errores',()=>{
 const scripts=[...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
 assert.ok(scripts.length>0,'No se encontró el script principal');
 assert.doesNotThrow(()=>new vm.Script(scripts[scripts.length-1][1]));
});
test('la PWA incluye su manifiesto y service worker',()=>{
 assert.match(html,/manifest\\.webmanifest/);
 assert.match(html,/serviceWorker/);
});
test('los flujos comerciales principales están presentes',()=>{
 for(const term of ['makeSale','showLedger','collectPayment','backup','showReceipt'])assert.ok(html.includes(term),term);
});
