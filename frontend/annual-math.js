// All instants are milliseconds. Calendar operations use UTC on a shifted clock.
var AnnualMath=(()=>{
 const M=AnalysisMath,F=Number.isFinite,D=86400000,Z=28800000;
 const date=t=>new Date(t+Z),start=(y,m=0)=>Date.UTC(y,m,1)-Z,stamp=t=>F(t)?date(t).toISOString().slice(0,19).replace('T',' '):'—';
 function shift(t,n){
  const d=date(t),day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);
  d.setUTCDate(Math.min(day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));
  return +d-Z;
 }
 function prepare(points,key,group){
  const years=new Map();
  for(const p of points){
   if(p.group!==group||!Object.hasOwn(p.values,key)||!F(p.time))continue;
   const d=date(p.time),year=d.getUTCFullYear();
   if(!years.has(year))years.set(year,[]);
   years.get(year).push({...p,m:d.getUTCMonth(),day:Math.floor((p.time+Z)/D),v:p.values[key],off:M.excluded(p,key)});
  }
  for(const rows of years.values())rows.sort((a,b)=>a.time-b.time);
  return years;
 }
 const pct=(n,d)=>d?100*n/d:null,cv=s=>s.n>1&&Math.abs(s.mean)>1e-12*Math.max(1,s.sd)?100*s.sd/Math.abs(s.mean):null;
 function describe(rows,key,year,{lsl=null,usl=null,target=null,direction=''}={}){
  const valid=rows.filter(p=>F(p.v)),n=valid.length,first=valid[0]?.time,last=valid.at(-1)?.time;
  const days=new Set(valid.map(p=>p.day)).size;
  const base={first,last,n,days,coverage:pct(days,(start(year+1)-start(year))/D),months:new Set(valid.map(p=>p.m)).size,missing:rows.filter(p=>!F(p.v)&&!p.off).length,excluded:rows.filter(p=>p.off).length,ok:n>1&&last>shift(first,6)};
  if(!base.ok)return base;
  const s=M.capability(rows,key,lsl,usl),values=valid.map(p=>p.v).sort((a,b)=>a-b),q=p=>M.quantile(values,p/100);
  const iqr=s.q3-s.q1,lower=s.q1-1.5*iqr,upper=s.q3+1.5*iqr;
  const high=p=>p.v>upper,low=p=>p.v<lower,out=p=>high(p)||low(p),anomalies=valid.filter(out);
  const spec=F(lsl)||F(usl),pass=v=>(!F(lsl)||v>=lsl)&&(!F(usl)||v<=usl);
  const both=F(lsl)&&F(usl),targeted=F(target);
  const hit=v=>direction==='up'?v>=target:direction==='down'?v<=target:direction==='range'?pass(v):v===target;
  const changes=[],deviations=[],modes=[];let maxCount=1,count=0,z3=0,z4=0,up=null,down=null;
  for(let i=0;i<n;i++){
   const v=values[i],z=s.sd?(v-s.mean)/s.sd:0;z3+=z**3;z4+=z**4;
   count=i&&v===values[i-1]?count+1:1;
   if(count>maxCount){modes.length=0;maxCount=count;}
   if(count>1&&count===maxCount)modes.push(v);
   if(targeted)deviations.push(Math.abs(v-target));
   if(i){const delta=valid[i].v-valid[i-1].v;changes.push({time:valid[i].time,delta});
    if(delta>0&&(!up||delta>up))up=delta;if(delta<0&&(!down||delta<down))down=delta;}
  }
  const cadence=valid[1].time-first,regular=spec&&cadence>0&&rows.length===n&&changes.every((c,i)=>c.time-valid[i].time===cadence);
  let good=null,bad=null;
  if(regular){let since=first;for(let i=0;i<n;i++){
   const p=valid[i],yes=pass(p.v);if(i&&pass(valid[i-1].v)!==yes)since=p.time;
   const hours=(p.time-since)/3600000;if(yes)good=Math.max(good??0,hours);else bad=Math.max(bad??0,hours);
  }}
  const monthly=Array.from({length:12},(_,m)=>{
   const points=valid.filter(p=>p.m===m),a=M.summarize(points.map(p=>p.v)),coverage=pct(new Set(points.map(p=>p.day)).size,(start(year,m+1)-start(year,m))/D);
   return {...a,m:m+1,points,coverage,eligible:a.n>=10&&coverage>=50,cv:cv(a),passRate:spec?pct(points.filter(p=>pass(p.v)).length,a.n):null,out:a.n?points.filter(out).length:null};
  });
  const score=v=>!F(v)?null:direction==='up'?v:direction==='down'?-v:direction==='near'&&targeted?-Math.abs(v-target):direction==='range'&&both?-Math.max(lsl-v,0,v-usl):null;
  monthly.forEach((a,i)=>{const b=monthly[i-1];if(b?.n&&a.n){a.diff=a.mean-b.mean;a.mom=b.mean?pct(a.diff,Math.abs(b.mean)):null;
    if(b.eligible&&a.eligible&&F(score(a.mean)))a.gain=direction==='range'?a.passRate-b.passRate:score(a.mean)-score(b.mean);}});
  const rank=(k,order=1)=>monthly.filter(a=>a.eligible&&F(a[k])).sort((a,b)=>order*(b[k]-a[k]))[0];
  const dev=M.summarize(deviations);
  return {...s,...base,valid,rows,monthly,rank,score,changes,anomalies,lower,upper,iqr,cv:cv(s),target,lsl,usl,
   mode:modes.length===1?modes[0]:null,range:s.max-s.min,maxTime:valid.find(p=>p.v===s.max).time,minTime:valid.find(p=>p.v===s.min).time,
   ...Object.fromEntries([1,5,10,25,50,75,90,95,99].map(p=>['P'+p,q(p)])),spread:q(95)-q(5),
   variance:s.sd**2,mad:M.summarize(values.map(v=>Math.abs(v-s.median))).median,se:s.sd/Math.sqrt(n),
   skew:n>2&&s.sd?n*z3/((n-1)*(n-2)):null,kurt:n>3&&s.sd?n*(n+1)*z4/((n-1)*(n-2)*(n-3))-3*(n-1)**2/((n-2)*(n-3)):null,
   up,down,step:M.summarize(changes.map(c=>Math.abs(c.delta))).mean,
   high:valid.filter(high).length,low:valid.filter(low).length,outRate:pct(anomalies.length,n),
   over:F(usl)?pct(values.filter(v=>v>usl).length,n):null,under:F(lsl)?pct(values.filter(v=>v<lsl).length,n):null,
   passed:spec?n-s.outside:null,failRate:spec?pct(s.outside,n):null,good,bad,bias:targeted?s.mean-target:null,maxDev:dev.max,mae:dev.mean,
   attainment:direction==='range'?both?s.passRate:null:targeted&&direction?pct(values.filter(hit).length,n):null,
   Cpu:both&&s.within>0?(usl-s.mean)/(3*s.within):null,Cpl:both&&s.within>0?(s.mean-lsl)/(3*s.within):null,
   Cpk:both?s.Cpk:null,Ppk:both?s.Ppk:null,center:both?100*Math.abs(2*s.mean-usl-lsl)/(usl-lsl):null};
 }
 function compare(years,key,y,opts){
  const a=describe(years.get(y)||[],key,y,opts);
  if(!a.ok)return {a};
  const from=shift(a.first,-12),to=shift(a.last,-12);
  const paired=(years.get(y-1)||[]).filter(p=>p.time>=from&&p.time<=to);
  const b=describe(paired,key,y-1,opts);
  return {a,b,from,to};
 }
 return {start,stamp,shift,prepare,describe,compare};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=AnnualMath;
