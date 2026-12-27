const $=i=>document.getElementById(i),hex={black:'#111',brown:'#7a4a24',red:'#d32f2f',orange:'#f57c00',yellow:'#fbd92d',green:'#2e8b45',blue:'#2563c9',violet:'#8440b0',grey:'#888',white:'#fff',gold:'#c9a227',silver:'#c4c8cc'};
let b=[],sel=0,rev=false,text='';
const sw=c=>`<span class="sw" style="background:${hex[c]||'transparent'}"></span>`;
function draw(){
 const n=b.length,r=R.roles(n),d=n<5?2:3,x=i=>i>d?370+(i-d-1)*42:170+i*38,f=document.activeElement,key=f.closest&&['g[data-i]','#tabs [data-i]','[data-c]'].find(s=>f.matches(s)),val=key&&(f.dataset.i??f.dataset.c);
 $('res').innerHTML=`<defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".3" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient></defs><path d="M60 65H540" stroke="#8d949a" stroke-width="8"/><path d="M60 63H540" stroke="#e3e7ea" stroke-width="2"/><rect x="140" y="30" width="320" height="70" rx="28" fill="#d8bd8a"/>`+b.map((c,i)=>`<g data-i="${i}" ${rev?'':'tabindex="0" role="button"'} aria-label="Band ${i+1}, ${r[i]}, ${c||'not set'}"><title>Band ${i+1}: ${r[i]}</title><rect x="${x(i)}" y="30" width="22" height="70" fill="${hex[c]||'#d8bd8a'}" stroke="${!rev&&i===sel?'#39d98a':'#5b4a2c'}" stroke-width="${!rev&&i===sel?4:1}" ${c?'':'stroke-dasharray="4"'}/><text x="${x(i)+11}" y="120" text-anchor="middle" fill="currentColor">${i+1}</text></g>`).join('')+'<rect x="140" y="30" width="320" height="70" rx="28" fill="url(#sh)" pointer-events="none"/>';
 $('pick').hidden=rev;
 $('tabs').innerHTML=b.map((c,i)=>`<button data-i="${i}" class="${i===sel?'on':''}">${sw(c)}${i+1} ${r[i]}</button>`).join('');
 $('lab').textContent=`Choose band ${sel+1} (${r[sel]})`;
 $('pal').innerHTML=R.allowed(n,sel).map(c=>`<button data-c="${c}" class="${b[sel]===c?'on':''}">${sw(c)}${c}</button>`).join('');
 $('calc').disabled=b.some((c,i)=>!R.allowed(n,i).includes(c));
 $('prog').textContent=`${b.filter(Boolean).length} of ${n} bands set`;
 if(key)document.querySelector(key.replace(/\[data-(i|c)\]$/,`[data-$1="${val}"]`))?.focus();
}
function clear(){text='';$('cp').disabled=true;$('st').textContent='';$('out').textContent=rev?'Enter a value to get its colour code.':'Pick a colour for every band, then calculate.'}
function show(o,note=''){
 const f=R.fmt,seq=o.bands.join(' - ');
 const lines=[`Colours: ${seq}`,`Significant digits: ${o.sig}`,`Nominal: ${o.sig} × ${['0.01','0.1','1','10','100','1k','10k','100k','1M','10M','100M','1G'][o.exp+2]} = ${f(o.ohms)}`,`Tolerance: ±${o.tol}%${o.bands.length===3?' (implied, no band)':''}`,`Minimum: ${o.ohms} × (1 − ${o.tol}/100) = ${f(o.min)}`,`Maximum: ${o.ohms} × (1 + ${o.tol}/100) = ${f(o.max)}`];
 if(o.ppm)lines.push(`Temperature coefficient: ${o.ppm} ppm/K`);
 const head=`${f(o.ohms)} ±${o.tol}%`;text=[head,note,...lines].filter(Boolean).join('\n');
 $('out').innerHTML=`<b>${head}</b>${note?`<p style="color:var(--am)">${note}</p>`:''}${lines.join('<br>')}`;$('cp').disabled=false;
}
function reset(){b=Array(+$('n').value).fill('');sel=0;
 $('k').hidden=b.length!==6;$('k').innerHTML=Object.entries(R.PPM).map(([c,p])=>`<option value="${c}" ${c==='brown'?'selected':''}>${p} ppm/K</option>`).join('');
 $('t').innerHTML=(b.length===3?[20]:[5,1,2,10,.5,.25,.1,.05]).map(t=>`<option value="${t}">±${t}%</option>`).join('');clear();draw()}
function mode(m){rev=m;$('m0').className=m?'':'on';$('m1').className=m?'on':'';$('dec').hidden=m;$('rev').hidden=!m;reset()}
document.addEventListener('click',e=>{
 const i=e.target.closest('[data-i]'),c=e.target.closest('[data-c]');
 if(i&&!rev){sel=+i.dataset.i;draw()}
 if(c){b[sel]=c.dataset.c;const next=b.indexOf('');if(next>=0)sel=next;clear();draw()}
});
$('n').onchange=reset;$('rs').onclick=()=>{$('v').value='';reset()};$('m0').onclick=()=>mode(false);$('m1').onclick=()=>mode(true);
$('k').onchange=$('v').oninput=$('u').onchange=$('t').onchange=()=>{b.fill('');clear();draw()};
$('th').onclick=()=>document.body.classList.toggle('light');
$('calc').onclick=()=>show(R.decode(b));
$('gen').onclick=()=>{try{const v=+$('v').value*+$('u').value,o=R.encode(v,b.length,+$('t').value,$('k').value);b=o.bands;draw();
 let note=o.exact?`Exact match, ${o.isStd?'':'not '}a standard ${o.std.name} value.`:`Approximate: ${R.fmt(v)} cannot be shown with ${b.length} bands. These bands are ${R.fmt(o.ohms)}, ${o.diff<0?'−':'+'}${R.fmt(Math.abs(o.diff))} (${+(o.diff/v*100).toPrecision(3)}%) from your request.`;
 note+=` Nearest ${o.std.name} value to your request: ${R.fmt(o.std.value)}.`;
 if(+$('t').value<1)note+=' (E192, the usual series for this tolerance, is not included.)';
 show(o,note)}catch(e){b.fill('');clear();draw();$('out').textContent=e.message}};
$('cp').onclick=()=>navigator.clipboard.writeText(text).then(()=>$('st').textContent='✓ Result copied to clipboard',()=>$('st').textContent='Copy was blocked. Select the result and copy it.');
document.addEventListener('keydown',e=>{const g=e.target.closest('g[data-i]');if(!g||rev)return;const n=b.length,k={ArrowLeft:-1,ArrowRight:1,Enter:0,' ':0}[e.key];if(k===undefined)return;e.preventDefault();sel=(+g.dataset.i+k+n)%n;draw();(k?$('res').querySelector(`[data-i="${sel}"]`):$('pal').querySelector('button')).focus()});
reset();
