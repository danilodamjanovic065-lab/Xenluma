(()=>{const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],TO='danilo@xenluma.com',E=encodeURIComponent;
const S={kv:[],broj:null,ul:''};
// stare adrese: /#start-closing vodi na stranu paketa
const m=location.hash.match(/^#start-([a-z]+)$/);if(m&&$('.home')){const a=$(`a[href="/packages/${m[1]}/"]`);if(a){location.replace(a.href+'#start');return}}
// meni
D.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.tel details[open]').forEach(d=>{d.open=false;$('summary',d).focus()})});
D.addEventListener('click',e=>$$('.tel details[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false}));
// adresa sa # otvara red
const otvori=()=>{let x;try{x=D.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}if(x&&x.dataset.stari!==undefined)x=x.closest('details');if(x&&x.tagName==='DETAILS'){x.open=true;x.scrollIntoView()}};
addEventListener('hashchange',otvori);otvori();
// provjere
const kv=$$('.ck input'),z=$('.sum');
const kvac=()=>{S.kv=kv.filter(x=>x.checked).map(x=>x.dataset.u+' '+x.dataset.a);const n=S.kv.length;if(z)z.textContent=n?(n===4?'All four are true for you.':n+' of 4 '+(n===1?'is':'are')+' true for you.'):'';pren()};
kv.forEach(x=>x.addEventListener('change',kvac));
// kupčev broj
const N=$('.num'),yo=$('.yours');
if(N){const k=JSON.parse(N.dataset.k),pr=JSON.parse(N.dataset.p),p=$$('input',N),o=$('output',N),g=$('.err',N);
 const rac=()=>{const b=p.map(x=>{const t=x.value.replace(/[$,%\s]/g,'');return t===''?null:/^(\d+\.?\d*|\.\d+)$/.test(t)?+t:NaN});let t='',v=1;
  if(b.some(Number.isNaN))t='Please use numbers only.';else k.forEach(([,q,i])=>{if(q==='p'&&b[i]>100)t='A percentage is 100 or less.'});
  const pun=b.every(x=>x!==null);
  if(!t&&pun)k.forEach(([op,q,i])=>{const x=q==='c'?i:q==='p'?b[i]/100:b[i];if(op==='/'&&!x)t='This number can’t be zero.';else v=op==='/'?v/x:v*x});
  S.broj=!t&&pun?'$'+Math.round(v).toLocaleString('en-US'):null;S.ul=p.map(x=>x.dataset.l+': '+x.value).join('; ');
  g.textContent=t;o.textContent=S.broj||'Type your numbers';o.classList.toggle('prazno',!S.broj);$('.rr',N).hidden=!S.broj;if(yo){yo.hidden=!S.broj;$('b',yo).textContent=S.broj||''}pren()};
 p.forEach(x=>x.addEventListener('input',rac));$('.pr',N).addEventListener('click',()=>{p.forEach((x,i)=>x.value=(+pr[i]).toLocaleString('en-US'));rac()})}
// obrazac
const f=$('#rq'),sel=$('#f-step'),nb=$('.pren');
function pren(){if(!nb)return;const a=[];if(S.kv.length)a.push(S.kv.length+' of 4 checks');if(S.broj)a.push('your number, '+S.broj);nb.hidden=!a.length;nb.textContent='We’ll add '+a.join(' and ')+'.'}
// pitanje u obrascu prati izabranu stepenicu
let B;const pit=()=>{if(!f)return;let P={};try{P=JSON.parse(f.dataset.pit)}catch{}const x=P[sel.value]||{pitanje:'What changed?',primjer:''};$('#l-sig').textContent=x.pitanje;$('#f-sig').placeholder=x.primjer||'';const sa=$('#sat');if(sa){sa.textContent=x.napomena||'';sa.hidden=!x.napomena}
 // plaćena stepenica: naslov, tekst i dugme ne smiju nuditi besplatni korak
 const h=$('#s-h');if(!h)return;const v=sel.value,i=v.lastIndexOf(', $'),b=$('.btn',f);if(!B)B={h:h.textContent,t:$('#s-t').textContent,n:$('#s-n').textContent,b:b.textContent};const pl=i>0,im=v.slice(0,i);
 h.textContent=pl?'Ask for '+im:B.h;b.textContent=pl?'Ask for '+im:B.b;$('#s-t').textContent=pl?v.slice(i+2)+'. You pay nothing now. You read the agreement first.':B.t;$('#s-n').textContent=pl?'Next: we reply, you read the agreement, and you decide. Work starts after you sign and pay.':B.n;};
if(sel){sel.addEventListener('change',pit);const id=new URLSearchParams(location.search).get('step'),o=id&&[...sel.options].find(x=>x.dataset.id===id||(x.dataset.stari||'').split(' ').includes(id));if(o)sel.value=o.value;pit();addEventListener('pageshow',()=>{if(o&&!f.hidden)sel.value=o.value;pit()})}
D.addEventListener('click',e=>{const a=e.target.closest('[data-step]');if(!a||!sel)return;const o=[...sel.options].find(x=>x.value===a.dataset.step);if(o){if(f.hidden)$('.nz').click();sel.value=o.value;pit();setTimeout(()=>$('#f-name').focus({preventScroll:true}),50)}});
if(f){const d=$('.done'),t=$('textarea',d),po=$('[role=status]',d);
 f.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(['name','email','site'].map(k=>[k,$('#f-'+k).value.trim()])),
  er={name:v.name?'':'Please add your name.',email:/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)?'':'Please add a work email.',site:v.site?'':'Please add your website.'};let prvi;
  for(const k in er){$('#e-'+k).textContent=er[k];const i=$('#f-'+k);i.setAttribute('aria-invalid',!!er[k]);if(er[k]&&!prvi)prvi=i}
  if(prvi){prvi.focus();return}
  const st=sel.value,sta=$('#f-sig').value.trim();
  t.value='I want: '+st+'\nName: '+v.name+'\nEmail: '+v.email+'\nWebsite: '+v.site+(sta?'\n'+$('#l-sig').textContent+' '+sta:'')+(S.kv.length?'\n\nTrue for us:\n- '+S.kv.join('\n- '):'')+(S.broj?'\n\nOur number: '+S.broj+' ('+S.ul+')':'');
  d.dataset.s=st;veze();f.hidden=true;d.hidden=false;$('h3',d).focus()});
 const veze=()=>{const s=E(d.dataset.s),b=E(t.value);$('.gm',d).href='https://mail.google.com/mail/?view=cm&fs=1&to='+TO+'&su='+s+'&body='+b;
  $('.ol',d).href='https://outlook.office.com/mail/deeplink/compose?to='+TO+'&subject='+s+'&body='+b;$('.ml',d).href='mailto:'+TO+'?subject='+s+'&body='+b};
 t.addEventListener('input',veze);
 if(matchMedia('(pointer:coarse)').matches){const a=$('.done .act'),x=$('.ml',d);a.prepend(x);x.classList.remove('o');$('.gm',d).classList.add('o')}
 $('.cp',d).addEventListener('click',async()=>{try{await navigator.clipboard.writeText(t.value)}catch{t.select();D.execCommand('copy')}po.textContent='Copied. Paste it into an email to '+TO+'.'});
 $('.nz',d).addEventListener('click',()=>{d.hidden=true;f.hidden=false;$('#f-name').focus()})}
// početna: na telefonu se otvara jedna grupa
const G=$$('.grp details');if(G.length&&matchMedia('(max-width:760px)').matches)G.forEach((d,i)=>{d.open=!i;d.name='grupa'});
// cjenovnik
const q=$('#q');if(q){const P=$$('.pl'),oa=$('.oa'),ns=$('.nema'),br=$('.br');
 const fil=()=>{const w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean),g=$('.chips :checked').value;let n=0,pk=0;
  P.forEach(d=>{const u=!g||d.dataset.g===g;let k=0;$$('tbody tr',d).forEach(r=>{const t=(d.dataset.t+' '+r.dataset.k+' '+r.textContent).toLowerCase(),ok=u&&w.every(x=>t.includes(x));r.hidden=!ok;k+=ok});d.hidden=!k;if(w.length)d.open=!!k;else if(d.dataset.a){d.open=false}d.dataset.a=w.length?1:'';n+=k;pk+=!!k});
  ns.hidden=!!n;br.textContent=w.length||g?n+(n===1?' step':' steps')+' in '+pk+(pk===1?' package':' packages'):'';ime()};
 const ime=()=>oa.textContent=P.filter(d=>!d.hidden).every(d=>d.open)?'Close all':'Open all';
 q.addEventListener('input',fil);$$('.chips input').forEach(x=>x.addEventListener('change',fil));
 oa.addEventListener('click',()=>{const v=P.filter(d=>!d.hidden),o=!v.every(d=>d.open);v.forEach(d=>d.open=o);ime()});P.forEach(d=>d.addEventListener('toggle',ime));$('.tools').hidden=false}
})();
