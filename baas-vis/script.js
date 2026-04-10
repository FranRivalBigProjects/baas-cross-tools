const res=document.getElementById('res');function run(){
let lines=data.value.split('\n').filter(x=>x.includes(':'));
let parsed=lines.map(l=>{let [k,v]=l.split(':');return {k,v:+v};}).sort((a,b)=>b.v-a.v);
res.innerText=parsed.map((x,i)=>`${i+1}. ${x.k} (${x.v})`).join('\n');
}