const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
test('el script integrado compila sin errores',()=>{
 const start=html.indexOf('<script>')+8;
 const end=html.indexOf('</script>',start);
 assert.ok(start>=8&&end>start,'No se encontró el script principal');
 assert.doesNotThrow(()=>new vm.Script(html.slice(start,end)));
});
test('la PWA incluye manifiesto y service worker',()=>{
 assert.ok(html.includes('manifest.webmanifest'));
 assert.ok(html.includes('serviceWorker'));
});
test('los flujos comerciales principales están presentes',()=>{
 for(const term of ['makeSale','showLedger','collectPayment','backup','showReceipt'])assert.ok(html.includes(term),term);
});
