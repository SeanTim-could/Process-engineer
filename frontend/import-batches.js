// Preserve actual merge decisions per cell. Old archives alone cannot establish ownership.
var ImportBatches=(()=>{
 const R=Se(),h=R.createElement,identity=(time,group,key)=>JSON.stringify([time,group,key]);
 function normalize(list=[]){
  if(!Array.isArray(list))throw Error('批次索引无效');
  const seen=new Set();
  for(const b of list){
   if(!b||!Number.isSafeInteger(b.start)||!Number.isSafeInteger(b.end)||!Number.isSafeInteger(b.count)||typeof b.id!=='string'||seen.has(b.id)||!/^ds_[\w-]+$/.test(b.id)||!Array.isArray(b.cells)||typeof b.file!=='string'||!Number.isFinite(b.at)||!Array.isArray(b.labels)||!b.labels.every(l=>typeof l==='string'))throw Error('导入批次无效');
   seen.add(b.id);
   for(const [unit,time,group,key,value,prior] of b.cells){
    if(typeof unit!=="string"||!/^[-\w]+$/.test(unit)||!Number.isSafeInteger(time)||typeof group!=='string'||!/^c_\d+$/.test(key)||!(value===null||Number.isFinite(value))||!(prior===null||prior==='absent'||Number.isFinite(prior)))throw Error('批次读数无效');
   }
  }
  return list;
 }
 function capture(state,plan,ids){
  const index=new Map(ids.map(id=>{
   const entry=state.datasets[id],d=entry.dataset;
   return [id,{id,file:d.filename+' / '+d.sheet,at:Date.now(),labels:d.columns.map(c=>c.label),count:entry.points.length,start:entry.points.reduce((t,p)=>Math.min(t,p.time),Infinity),end:entry.points.reduce((t,p)=>Math.max(t,p.time),-Infinity),cells:[]}];
  }));
  for(const output of plan.outputs){
   const old=state.datasets[output.dataset.id],before=new Map((old?.points||[]).map(p=>[CN(p),p]));
   for(const [p,key,winner,prior] of output.decisions){
    if(!index.has(winner.source)||!/^c_\d+$/.test(key))continue;
    const prev=before.get(CN(p))?.values;
    index.get(winner.source).cells.push([p.unit,p.time,p.group,key,winner.value,prev&&Object.hasOwn(prev,key)?prev[key]:prior?prior.value:'absent']);
   }
   delete output.decisions;
  }
  const history=[...(state.analytics?.imports??[]),...index.values()];
  state.analytics={...DataAnalysis.normalize(state.analytics),imports:normalize(history)};
 }
 function erase(state,id){
  const list=state.analytics.imports,i=list.findIndex(b=>b.id===id),batch=list[i];
  if(!batch||state.datasets[id]?.dataset.role!=='archive')throw Error('无法确认批次归属，已取消。');
  const affected=new Map();
  for(const [unit,time,group,key,value,prior] of batch.cells){
   const source='ds_unit_'+unit,entry=state.datasets[source];
   if(!entry?.dataset.columns.some(c=>!c.formula&&c.key===key))throw Error('指标已经改变，无法安全撤销。');
   if(!affected.has(unit))affected.set(unit,{entry,rows:new Map(entry.points.map(p=>[identity(p.time,p.group,''),p])),pending:new Map(),touched:new Set()});
   affected.get(unit).pending.set(identity(time,group,key),{time,group,key,value,prior});
  }
  // Relink later writes so deleting them cannot resurrect a deleted predecessor.
  for(const b of list.slice(i+1))for(const cell of b.cells){
   const [unit,t,g,k]=cell,map=affected.get(unit)?.pending,key=identity(t,g,k),prev=map?.get(key);
   if(prev){if(cell[5]===prev.value)cell[5]=prev.prior;map.delete(key);}
  }
  for(const {entry,rows,pending,touched} of affected.values()){
   const d=entry.dataset,keys=d.columns.filter(c=>!c.formula).map(c=>c.key);
   for(const {time,group,key,value,prior} of pending.values()){
    const p=rows.get(identity(time,group,''));
    if(!p||p.values[key]!==value)throw Error('数据已被其他操作修改，无法安全撤销。');
    if(prior==='absent')delete p.values[key];else p.values[key]=prior;
    touched.add(p);
   }
   entry.points=entry.points.filter(p=>!touched.has(p)||keys.some(k=>Object.hasOwn(p.values,k)));
   d.count=d.expectedCount=entry.points.length;d.start=entry.points[0]?.time??0;d.end=entry.points.at(-1)?.time??0;
   d.groups=[...new Set(entry.points.map(p=>p.group))];d.updatedAt=new Date().toISOString();
  }
  list.splice(i,1);delete state.datasets[id];
 }
 function request(state,body){
  const next=structuredClone(state),b=next.analytics?.imports?.find(v=>v.id===body.id);
  if(!b||body.version!==vC(JSON.stringify(b)))throw Error('导入记录已变化，请刷新。');
  erase(next,b.id);FormulaHealth.recalculate(next);
  Object.assign(qt(),DC({format:'process-studio-offline',version:1,state:next}));
  return Response.json({ok:true});
 }
 function Page({api}){
  const [items,set]=R.useState([]),[error,fail]=R.useState('');
  R.useEffect(()=>{api('/api/analytics?batches=1').then(set).catch(e=>fail(e.message));},[]);
  async function remove(b,range){
   if(!confirm('删除 '+b.file+'？影响 '+range+'，涉及 '+b.cells.length+' 个写入值。保留后续批次，恢复被覆盖值。'))return;
   if(!confirm('确认永久删除此导入批次并重新计算公式？'))return;
   try{await Ei();await api('/api/analytics','PUT',{action:'erase-batch',id:b.id,version:vC(JSON.stringify(b))});location.reload();}catch(e){fail(e.message);}
  }
  return h('section',{className:'panel'},h('h2',null,'导入批次'),h('p',{className:'small muted'},'仅列出有明确归属的生产与 LIMS 文件导入。旧档案、自动同步和日报不推断归属。PCA 请在独立数据的导入记录中管理。'),error&&h('p',{role:'alert'},error),
   ...items.slice().reverse().map(b=>{
    const range=AnnualMath.stamp(b.start)+' 至 '+AnnualMath.stamp(b.end)+(b.cells.length?'':' · 未写入新值');
    return h('article',{key:b.id},h('h3',null,b.file),h('p',null,'导入于 '+AnnualMath.stamp(b.at)+' · '+b.count+' 条 · '+range),h('p',null,[...new Set(b.cells.map(c=>c[0]))].join('、')+' · '+b.labels.join('、')),h('button',{className:'button danger',onClick:()=>remove(b,range)},'删除此批次'));
   }));
 }
 return {normalize,capture,erase,request,Page};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=ImportBatches;
