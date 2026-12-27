(()=>{
const q=id=>document.getElementById(id);
function run(out,fn){try{q(out).textContent=fn()}catch(e){q(out).textContent=e.message}}
function combine(kind){run('spo',()=>{
 const a=q('list').value.split(/[,\n]+/).filter(s=>s.trim()).map(Calc.parse);
 return `${kind==='series'?'Series':'Parallel'} total of ${a.map(r=>Calc.si(r,'Ω')).join(', ')}: ${Calc.si(Calc[kind](a),'Ω')}`})}
q('ser').onclick=()=>combine('series');
q('par').onclick=()=>combine('parallel');
q('solve').onclick=()=>run('ohmo',()=>{
 const o=Calc.ohm(...['ov','oi','or'].map(id=>q(id).value.trim()?Calc.parse(q(id).value):null));
 return `V = ${Calc.si(o.v,'V')}, I = ${Calc.si(o.i,'A')}, R = ${Calc.si(o.r,'Ω')}, P = ${Calc.si(o.p,'W')}`});
q('clr').onclick=()=>{for(const id of['ov','oi','or'])q(id).value='';q('ohmo').textContent=''};
})();
