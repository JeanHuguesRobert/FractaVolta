import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'guide-handoff-'));
try{
 const script=fs.readFileSync(new URL('../docs/assets/guide.js',import.meta.url),'utf8');
 // Actual browser, actual widget client, mocked endpoint only. No provider or
 // real visitor data. The temporary profile cannot change a user's storage.
 const markup=`<!doctype html><meta charset="utf-8"><div class="guide-widget" data-guide-endpoint="/fixture" data-guide-locale="fr" data-guide-mode="page" data-guide-page-path="/fr/guide">
 <div class="guide-widget__panel"><button class="guide-widget__clear">Effacer</button>
 <div class="guide-widget__log"></div><form class="guide-widget__form"><textarea class="guide-widget__input" required></textarea><button class="guide-widget__submit" type="submit">Demander</button><button type="button" data-guide-draft-handoff>Préparer</button></form><div data-guide-draft-panel></div></div></div>
 <pre id="result">PENDING</pre>
 <script>
 let calls=0,mode='success';
 window.fetch=async()=>{calls++;if(mode==='failure')throw Error('offline');return new Response(JSON.stringify(mode==='fallback'?{ok:true,mode:'documentary_fallback',answer:'Orientation',fallback:{prompt:'Extrait documentaire attribué'},sources:[]}:{ok:true,answer:'Réponse publique',sources:[{source_id:'S1',title:'Source',url:'https://corpus.fractavolta.com/FractaVolta/README.md'}],context:{excerpts:[{source_id:'S1',text:'Extrait de la source'}]}}),{headers:{'Content-Type':'application/json'}})};
 </script><script>${script}</script>
 <script>
 const q=s=>document.querySelector(s),wait=()=>new Promise(r=>setTimeout(r,40)),check=(v,m)=>{if(!v)throw Error(m)};
 window.addEventListener('DOMContentLoaded',async()=>{try{
 const input=q('.guide-widget__input'),form=q('.guide-widget__form');
 input.value='Question brouillon';
 q('[data-guide-draft-handoff]').click();
 let p=q('[data-guide-draft-panel] textarea');check(p&&!p.readOnly,'draft editable');check(p.value.includes('Question brouillon')&&p.value.includes('fractavolta.com/llms.txt'),'draft context');check(!calls,'draft made network call');check(!q('[data-guide-draft-panel] .guide-widget__handoff-panel').hidden,'draft panel closed');
 p.value+=' MODIFICATION';check(p.value.includes('MODIFICATION'),'edit');
 async function send(question){input.value=question;form.requestSubmit();for(let i=0;i<30&&q('.guide-widget__submit').disabled;i++)await wait();return [...document.querySelectorAll('.guide-widget__answer')].at(-1);}
 let a=await send('Question succès');p=a.querySelector('textarea');check(p.value.includes('Question succès')&&p.value.includes('Réponse publique')&&p.value.includes('Extrait de la source')&&p.value.includes('FractaVolta/README.md'),'successful handoff');check(!p.readOnly,'success editable');a.querySelector('.guide-widget__handoff-toggle').click();check(!a.querySelector('.guide-widget__handoff-panel').hidden,'success toggle');
 mode='fallback';a=await send('Question dégradée');p=a.querySelector('textarea');check(p.value.includes('Question dégradée')&&p.value.includes('Extrait documentaire attribué')&&p.value.includes('fractavolta.com/llms.txt'),'fallback handoff');check(!a.querySelector('.guide-widget__handoff-panel').hidden,'fallback open');
 mode='failure';a=await send('Question hors réseau');p=a.querySelector('textarea');check(p.value.includes('Question hors réseau')&&p.value.includes('fractavolta.com/llms.txt'),'network fallback');check(calls===3,'unexpected requests');q('.guide-widget__clear').click();check(!q('[data-guide-draft-panel] textarea')&&!q('.guide-widget__answer'),'clear');q('#result').textContent='PASS';
 }catch(e){q('#result').textContent='FAIL: '+e.message;}});
 </script>`;
 const page=path.join(dir,'test.html');fs.writeFileSync(page,markup);
 const result=execFileSync(process.env.CHROMIUM||'chromium',['--headless','--no-sandbox','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+path.join(dir,'profile'),'--virtual-time-budget=5000','--dump-dom','file://'+page],{encoding:'utf8',timeout:25000,stdio:['ignore','pipe','ignore']});
 assert.match(result,/<pre id="result">PASS<\/pre>/,result.match(/<pre id="result">[\s\S]*?<\/pre>/)?.[0]);
 console.log(JSON.stringify({ok:true,checks:['draft_no_inference','editable','success','documentary_fallback','network_failure','clear'],provider_calls:0,mocked_endpoint_calls:3}));
}finally{fs.rmSync(dir,{recursive:true,force:true});}
