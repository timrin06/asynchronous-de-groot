export function study(allowedGraphs = null) {
const R=100,EPS=.01,H=2500,SEED=20261216;
function rng(seed){let a=seed>>>0; return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}}
function graph(kind,n,w=1){
const c=Array.from({length:n},()=>Array(n).fill(0));const edge=(i,j,x=1)=>{c[i][j]=c[j][i]=x};
let pos=Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)]);
if(kind==="complete"){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edge(i,j);}
else if(kind==="star"){for(let i=1;i<n;i++)edge(0,i);pos=[[0,0],...Array.from({length:n-1},(_,i)=>[Math.cos(i*2*Math.PI/(n-1)),Math.sin(i*2*Math.PI/(n-1))])];}
else if(["path","cycle"].includes(kind)){for(let i=0;i<n-1;i++)edge(i,i+1);if(kind==="cycle")edge(n-1,0);else pos=Array.from({length:n},(_,i)=>[2*i/(n-1)-1,0]);}
else if(kind==="grid"){let m=Math.sqrt(n);for(let i=0;i<n;i++){if(i%m<m-1)edge(i,i+1);if(i+m<n)edge(i,i+m);}pos=Array.from({length:n},(_,i)=>[i%m,-Math.floor(i/m)]);}
else {let m=kind==="weak_bridge"?n/2:Math.floor(n/3),b=n-2*m;for(let lo of [0,m+b])for(let i=lo;i<lo+m;i++)for(let j=i+1;j<lo+m;j++)edge(i,j);for(let i=m-1;i<m+b;i++)edge(i,i+1,i===m-1?w:1);
pos=[...Array.from({length:m},(_,i)=>[-2+Math.cos((i-m+1)*2*Math.PI/m),Math.sin((i-m+1)*2*Math.PI/m)]),...Array.from({length:b},(_,i)=>[-1+2*(i+1)/(b+1),0]),...Array.from({length:m},(_,i)=>[2-Math.cos(i*2*Math.PI/m),Math.sin(i*2*Math.PI/m)])]}
let d=c.map(r=>r.filter(x=>x>0).length);let p=c.map((r,i)=>r.map((x,j)=>x?x/Math.max(d[i],d[j]):0));for(let i=0;i<n;i++){p[i][i]=Math.max(0,1-p[i].reduce((a,b)=>a+b,0));if(Math.abs(p[i].reduce((a,b)=>a+b,0)-1)>1e-12)throw Error("row sum")}
return {p,pos};}
function gap(p){let a=p.map(r=>r.slice()),n=a.length;for(let iter=0;iter<100*n*n;iter++){let v=0,i=0,j=1;for(let k=0;k<n;k++)for(let l=k+1;l<n;l++)if(Math.abs(a[k][l])>v){v=Math.abs(a[k][l]);i=k;j=l;}if(v<1e-12)break;let ang=.5*Math.atan2(2*a[i][j],a[j][j]-a[i][i]),c=Math.cos(ang),s=Math.sin(ang),ii=a[i][i],jj=a[j][j],ij=a[i][j];a[i][i]=c*c*ii-2*s*c*ij+s*s*jj;a[j][j]=s*s*ii+2*s*c*ij+c*c*jj;a[i][j]=a[j][i]=0;for(let k=0;k<n;k++)if(k!==i&&k!==j){let x=a[k][i],y=a[k][j];a[k][i]=a[i][k]=c*x-s*y;a[k][j]=a[j][k]=s*x+c*y;}}let eig=a.map((r,i)=>r[i]).sort((a,b)=>b-a);return 1-eig[1];}
function simulate(p,f0,seed,record=false,horizon=H,eps=EPS){let n=f0.length,f=f0.slice(),u=rng(seed),t=0,e=0,lo=Math.min(...f),hi=Math.max(...f),hist=record?[[0,...f]]:null;
let rows=p.map(r=>r.map((x,i)=>[i,x]).filter(x=>x[1]>0));
while(hi-lo>eps){let nt=t-Math.log(1-u())/n;if(nt>horizon){t=horizon;break;}t=nt;let i=Math.floor(u()*n),a=0;for(let [j,x] of rows[i])a+=x*f[j];f[i]=a;e++;let l=Infinity,h=-Infinity;for(let x of f){if(x<l)l=x;if(x>h)h=x;}if(l+1e-10<lo||h-1e-10>hi)throw Error("diameter invariant");lo=l;hi=h;if(record&&e%Math.max(1,n>>1)===0)hist.push([t,...f]);}
if(record&&hist.at(-1)[0]!==t)hist.push([t,...f]);return {t,e,lo,hi,done:hi-lo<=eps,hist};}
let rows=[],trials=[],cases={},top=[],caseIndex=0;
function run(study,kind,n,w){const index=caseIndex++; if (allowedGraphs && !allowedGraphs.includes(kind)) return; const id=`${study}:${kind}:${n}:${w}`, {p,pos}=graph(kind,n,w), f0=Array.from({length:n},(_,i)=>+(i>=n/2)),seeds=Array.from({length:R},(_,i)=>(SEED+index*10000+i*37)>>>0);let ts=[],ms=[],completed=0,hist=null;
for(let i=0;i<R;i++){let r=simulate(p,f0,seeds[i],i===0);ts.push(r.t);if(r.done){completed++;ms.push((r.lo+r.hi)/2)}trials.push({case:id,trial:i,seed:seeds[i],time:r.t,events:r.e,done:+r.done,lo:r.lo,hi:r.hi});if(i===0)hist=r.hist;}
const avg=a=>a.reduce((s,x)=>s+x,0)/a.length,sd=a=>Math.sqrt(a.reduce((s,x)=>s+(x-avg(a))**2,0)/(a.length-1));let mean=avg(ts),gm=gap(p);let row={study,graph:kind,n,w,gamma:gm,repeats:R,completed,mean_tau:completed===R?mean:null,se_tau:completed===R?sd(ts)/Math.sqrt(R):null,observed_mean:mean,limit_mean:completed===R?avg(ms):null,limit_sd:completed===R?sd(ms):null};rows.push(row);cases[id]={p,f0,seeds};if(study==="topology")top.push({row,p,pos,f0,hist});}
for(let k of ["complete","star","cycle","path","grid","barbell","weak_bridge"])run("topology",k,16,k==="weak_bridge"?.2:1);
for(let w of [1,.5,.2,.1])run("bridge","weak_bridge",16,w);
for(let k of ["path","cycle"])for(let n of [8,16,32])run("size",k,n,1);
return {rows,trials,cases,top,epsilon:EPS,horizon:H,repeats:R,seed:SEED};
}
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const csv=a=>Object.keys(a[0]).join(",")+"\n"+a.map(x=>Object.keys(a[0]).map(k=>x[k]??"").join(",")).join("\n")+"\n";
export function writeStudy(allowedGraphs, output) {
fs.mkdirSync(output,{recursive:true});
const r=study(allowedGraphs);
fs.writeFileSync(path.join(output,"summary.csv"),csv(r.rows));
fs.writeFileSync(path.join(output,"trials.csv"),csv(r.trials));
fs.writeFileSync(path.join(output,"configuration.json"),JSON.stringify({epsilon:r.epsilon,horizon:r.horizon,repeats:r.repeats,seed:r.seed,cases:r.cases},null,1));
fs.writeFileSync(path.join(output,"sample-trajectories.json"),JSON.stringify(r.top.map(x=>({graph:x.row.graph,history:x.hist.filter((_,i)=>i%Math.max(1,Math.ceil(x.hist.length/180))===0||i===x.hist.length-1)}))));
// Округление только для вывода в консоль. В файлах сохраняется полная точность.
const displayRows = r.rows.map(row => Object.fromEntries(
  Object.entries(row).map(([key, value]) => [
    key, typeof value === "number" ? Number(value.toFixed(3)) : value
  ])
));
console.log(displayRows); console.log("Completed",r.trials.filter(x=>x.done).length,"of",r.trials.length);
return r;
}
if (process.argv[1] && path.resolve(process.argv[1])===path.resolve(fileURLToPath(import.meta.url))) {
writeStudy(null,path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../results"));
}
