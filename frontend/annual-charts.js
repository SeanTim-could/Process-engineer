// SVGs share the workbench exporter. Reference labels are laid out independently of their true ordinates.
var AnnualCharts=(()=>{
 const R=Se(),h=R.createElement,F=Number.isFinite,M=AnalysisMath,A=AnnualMath;
 const fmt=v=>F(v)?String(+v.toPrecision(7)):'—',blue='#1977b8',red='#db4855',ink='#455f78';
 const refs=[['max','Max','#9456bb'],['P95','P95','#b87522'],['q3','Q3 · 75%','#008573'],['mean','Mean','#2368c4'],['median','Q2 · 50%','#c45117'],['q1','Q1 · 25%','#8046bb'],['P5','P5','#677a29'],['min','Min','#486181'],['usl','USL',red],['lsl','LSL','#b53153'],['target','Target','#178038']];
 const line=(x1,y1,x2,y2,stroke,extra={})=>h('line',{x1,y1,x2,y2,stroke,...extra});
 const text=(x,y,t,fill=ink,anchor='middle')=>h('text',{x,y,fill,textAnchor:anchor,fontSize:13},t);
 const dot=(x,y,t,color=blue,r=4)=>h('circle',{cx:x,cy:y,r,fill:color},h('title',null,t));
 function frame(title,body,toggles,extra,pointQuery){
  return h(Frame,{title,body,toggles,extra,pointQuery});
 }
 function Frame({title,body,toggles,extra,pointQuery}){
  const root=R.useRef(),[zoom,z]=R.useState(1),[error,set]=R.useState('');
  const act=fn=>()=>Promise.resolve().then(fn).catch(e=>set(e.message));
  const icon=(label,path,fn)=>h('button',{type:'button',className:'button small-button chart-action',title:label,'aria-label':label,onClick:act(fn)},
    h('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:path})));
  return h('section',{ref:root,className:'analysis-figure panel annual-figure'},
    h('div',{className:'analysis-figure-head'},h('div',null,h('h3',null,title)),
     h(YearlyMeans.Header,{model:{list:[]}},
      icon('缩放 ×'+zoom,zoom===3?'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14 M15 15l6 6 M7 10h6':'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14 M15 15l6 6 M7 10h6 M10 7v6',()=>z(zoom===3?1:zoom+1)),
      icon('全屏','M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',()=>document.fullscreenElement?document.exitFullscreen():root.current.requestFullscreen()),
      pointQuery&&h(PointExclusions.Tools,pointQuery),
      ...['SVG','PNG'].map(t=>h('button',{key:t,className:'button small-button',onClick:act(()=>AnalysisPlots.saveSvg(root.current.querySelector('svg.annual-svg'),title,t==='PNG'))},'导出 '+t)))),
    error&&h('p',{role:'alert'},error),extra,toggles,h('div',{style:{overflow:'auto'}},
    h('svg',{className:'annual-svg','data-complete-chart':'1',role:'img','aria-label':title,viewBox:'0 0 1100 432',width:1100,height:432,style:{width:zoom*100+'%',minWidth:940,height:'auto',display:'block'},fontFamily:'sans-serif'},
    text(98,23,title,ink,'start'),...body)));
 }
 function toggles(items,hidden,set){
  return h('div',{className:'annual-switches'},...items.map(([key,label,color])=>h('label',{key,style:{color}},
   h('input',{type:'checkbox',checked:!hidden[key],onChange:()=>set(old=>({...old,[key]:!old[key]}))}),label)));
 }
 function scale(values,xEnd=1010){
  const v=values.filter(F),lo=v.reduce((a,b)=>Math.min(a,b),Infinity),hi=v.reduce((a,b)=>Math.max(a,b),-Infinity);
  const pad=(hi-lo||Math.abs(hi)||1)*.08,min=lo-pad,max=hi+pad,y=v=>382-330*(v-min)/(max-min),body=[];
  for(let i=0;i<=5;i++){const t=min+(max-min)*i/5;body.push(line(100,y(t),xEnd,y(t),'#afc3d0',{opacity:.42}),text(92,y(t)+4,fmt(t),ink,'end'));}
  return {y,body};
 }
 function Trend({a,title,points,controls,pointQuery}){
  const [off,set]=R.useState({}),items=refs.filter(([k])=>F(a[k])),active=items.filter(([k])=>!off[k]);
  const {y,body}=scale([a.min,a.max,...active.map(([k])=>a[k]),...points.map(p=>p.v)],835);
  const first=Math.min(a.first,points[0]?.time??a.first),last=a.last,x=t=>100+735*(t-first)/(last-first);
  for(let i=0;i<=6;i++){const t=first+(last-first)*i/6;body.push(text(x(t),409,A.stamp(t).slice(5,10)));}
  if(!off.lsl&&!off.usl&&F(a.lsl)&&F(a.usl))body.push(h('rect',{x:100,width:735,y:y(a.usl),height:y(a.lsl)-y(a.usl),fill:'#41bd79',opacity:.12}));
  const bins=new Map();
  for(const p of points){
   const key=Math.floor(x(p.time)*2);
   if(!bins.has(key))bins.set(key,[]);
   bins.get(key).push(p);
  }
  const shown=[];
  for(const bin of bins.values()){
   if(bin.length<5){shown.push(...bin);continue;}
   const valid=bin.filter(p=>F(p.v)).sort((a,b)=>a.v-b.v);
   shown.push(...[...new Set([bin[0],valid[0],valid.at(-1),bin.find(p=>!F(p.v)),bin.at(-1)])].filter(Boolean).sort((a,b)=>a.time-b.time));
  }
  let path='',prev;
  const gap=points.length>1?M.summarize(points.slice(1).map((p,i)=>p.time-points[i].time)).median:0;
  for(const p of shown){
   if(!F(p.v)){prev=null;continue;}
   const px=x(p.time),py=y(p.v),warning=p.v<a.lower||p.v>a.upper;
   path+=(prev&&p.day-prev.day<=1&&p.time-prev.time<=Math.max(1,gap)*1.6?'L':'M')+px+','+py;
   body.push(dot(px,py,A.stamp(p.time)+' · '+fmt(p.v),warning?red:blue,warning?4:shown.length>500?2:3));prev=p;
  }
  body.push(h('path',{d:path,stroke:blue,strokeWidth:1.5,fill:'none',pointerEvents:'none'}));
  const ordered=active.sort(([k],[l])=>a[l]-a[k]);let bottom=28;
  ordered.forEach(([k,label,color],i)=>{
   const py=y(a[k]),ty=Math.min(388-24*(ordered.length-i-1),Math.max(bottom+24,py));bottom=ty;
   body.push(line(100,py,835,py,color,{'data-ref':k,pointerEvents:'none',strokeWidth:1.7,strokeDasharray:['9 4','3 4','12 3 2 3','none'][i%4]}),
    line(835,py,858,ty,color),text(864,ty+4,label,color,'start'),text(1085,ty+4,fmt(a[k]),color,'end'));
  });
  if(!points.some(p=>F(p.v)))body.push(text(450,44,'该粒度无有效数据'));
  return frame(title,body,toggles(items,off,set),controls,pointQuery);
 }
 function Monthly({title,a,b,kind,pointQuery}){
  const [off,set]=R.useState({}),box=kind==='box',hist=kind==='hist',yoy=kind==='yoy',bar=kind==='out';
  const items=hist?refs.filter(([k])=>['mean','median','usl','lsl'].includes(k)&&F(a[k])):box?[['box','月度箱体 · 1.5 IQR',blue],['out','月内异常',red]]:[['a',yoy?'本年':title,blue],...(yoy?[['b','上年',red]]:[])];
  const series=yoy?[a,b]:[a],key=yoy?'mean':kind;
  const bins=hist?M.histogram(a.valid.map(p=>p.v)):[],values=hist?[0,...bins.map(d=>d.count)]:box?[a.min,a.max]:series.flatMap(s=>s.monthly.map(m=>m[key])).filter(F);
  if(hist&&!bins.length)return h('p',null,'分布范围不可计算。');
  if(values.length===0)return h('section',{className:'panel'},h('h3',null,title),h('p',null,'暂无可用数据，请设置规格限或检查样本数。'));
  if(bar)values.push(0);
  const {y,body}=scale(values),x=i=>138+i*76;
  if(hist){
   const limits=items.filter(([k])=>!off[k]).map(([k])=>a[k]),lo=Math.min(a.min,bins[0].from,...limits),hi=Math.max(a.max,bins.at(-1).to,...limits),pos=v=>100+910*(v-lo)/(hi-lo);
   for(const d of bins)body.push(h('rect',{x:pos(d.from),width:Math.max(.5,pos(d.to)-pos(d.from)-1),y:y(d.count),height:y(0)-y(d.count),fill:blue,opacity:.72},h('title',null,fmt(d.from)+' ~ '+fmt(d.to)+' · '+d.count)));
   for(let i=0;i<7;i++)body.push(text(100+910*i/6,409,fmt(lo+(hi-lo)*i/6)));
   items.forEach(([k,l,c],i)=>{if(!off[k])body.push(line(pos(a[k]),50,pos(a[k]),y(0),c,{strokeWidth:2,strokeDasharray:'6 3'}),text(210+i*234,44,l+' '+fmt(a[k]),c));});
  }else{
   a.monthly.forEach((m,i)=>body.push(text(x(i),410,m.m+'月')));
   if(box)a.monthly.forEach((m,i)=>{
    if(!m.n)return;
    const r=1.5*(m.q3-m.q1),inside=[],outside=[];
    for(const p of m.points)(p.v<m.q1-r||p.v>m.q3+r?outside:inside).push(p.v);
    const l=x(i),s=M.summarize(inside);
    if(!off.box)body.push(line(l,y(s.min),l,y(s.max),ink),...[s.min,s.max].map(v=>line(l-9,y(v),l+9,y(v),ink)),
     h('rect',{x:l-20,y:y(m.q3),width:40,height:Math.max(1,y(m.q1)-y(m.q3)),fill:'#acd9f5',stroke:blue},h('title',null,[s.min,m.q1,m.median,m.q3,s.max].map(fmt).join(' / '))),line(l-20,y(m.median),l+20,y(m.median),blue,{strokeWidth:3}));
    if(!off.out)for(const v of new Set(outside))body.push(dot(l,y(v),fmt(v),red,2));
   });
   else series.forEach((s,j)=>{
    const [id,label,c]=items[j];if(off[id])return;
    if(yoy)body.push(text(810+j*105,23,label,c));
    s.monthly.forEach((m,i)=>{
     const v=m[key],prev=s.monthly[i-1]?.[key];if(!F(v))return;
     if(bar)body.push(h('rect',{x:x(i)-17,width:34,y:y(v),height:y(0)-y(v),fill:red}));
     else if(F(prev))body.push(line(x(i-1),y(prev),x(i),y(v),c,{strokeWidth:2}));
     body.push(dot(x(i),y(v),label+' · '+m.m+'月 '+fmt(v),bar?red:c,5));
    });
   });
  }
  return frame(title,body,toggles(items,off,set),null,pointQuery);
 }
 return {Trend,Monthly,fmt};
})();
