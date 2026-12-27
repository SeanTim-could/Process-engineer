// Shared, reversible analysis exclusions. Source measurements are never rewritten.
var PointExclusions = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath,P=AnalysisPlots,A=AnalysisPointMath,cache=new Map();
  function entry(){const key=AccountAuth.storageKey();if(!cache.has(key))cache.set(key,{revision:0,version:0,points:[]});return cache.get(key);}
  function seed(analytics){const e=entry(),revision=analytics?.exclusionRevision??0,points=analytics?.excludedPoints??[];
    if(e.revision===revision&&JSON.stringify(e.points)===JSON.stringify(points))return;
    e.revision=revision;e.version++;e.points=points;window.dispatchEvent(new Event("analysis-points-changed"));
  }
  function useVersion(){const [version,setVersion]=R.useState(()=>entry().version);R.useEffect(()=>{const key=AccountAuth.storageKey(),change=()=>{if(AccountAuth.storageKey()===key)setVersion(entry().version);};window.addEventListener("analysis-points-changed",change);return()=>window.removeEventListener("analysis-points-changed",change);},[]);return version;}
  const apply=(sourceId,rows)=>A.apply(sourceId,rows,entry().points);
  function filterRecords(records,metric,unit){const points=entry().points.filter(p=>p.sourceId==="raw:"+unit.id&&p.key===metric.id);if(!points.length)return records;
    const ids=new Set(points.map(A.identity));return records.filter(row=>!ids.has(A.identity({sourceId:"raw:"+unit.id,unit:row.unit,time:St(row.date),group:"",key:metric.id,value:jmCore([row],metric,unit)})));
  }
  const original=row=>row.excludedValues?{...row,values:{...row.values,...row.excludedValues}}:row;
  function rawChartData(data,records,metric,unit){
    const points=entry().points.filter(p=>p.sourceId==="raw:"+unit.id&&p.key===metric.id);if(!points.length)return data;
    const ids=new Set(points.map(A.identity)),omitted=new Set();
    for(const row of records)if(ids.has(A.identity({sourceId:"raw:"+unit.id,unit:row.unit,time:St(row.date),group:"",key:metric.id,value:jmCore([row],metric,unit)})))omitted.add(row.date);
    return omitted.size?data.filter(point=>point.value!==null||!omitted.has(point.full)):data;
  }
  const recordView=records=>entry().points.some(p=>p.sourceId.startsWith("raw:"))?[...records]:records;
  async function api(url,method="GET",body){const response=await T0(url,{method,headers:body?{"Content-Type":"application/json"}:undefined,body:body?JSON.stringify(body):undefined}),data=await response.json();if(!response.ok)throw new Error(data.error);return data;}
  function Tools({annual,sourceId,keys,group,allGroups=true,from="",to="",queries,title="",disabled=false,labelled=false}){
    const [open,setOpen]=R.useState(false);useVersion();
    const date=(value,end=false)=>/^\d{4}-\d{2}-\d{2}$/.test(value)?value+(end?"T23:59":"T00:00"):value.replace(" ","T");
    return h(R.Fragment,null,h("button",{type:"button",className:"button small-button",disabled,"data-chart-action-label":labelled?"true":undefined,"aria-label":title?"删除异常点："+title:undefined,onClick:()=>setOpen(true)},"删除异常点"),open&&h(Editor,{annual,query:{sourceId,keys,group,allGroups,from:date(from),to:date(to,true)},queries,onClose:()=>setOpen(false)}));
  }
  function Editor({annual,query,queries,onClose}){
    const namespace=AccountAuth.storageKey(),root=R.useRef(null),[catalog,setCatalog]=R.useState(null),[choice,setChoice]=R.useState(query),[data,setData]=R.useState(null),[selected,setSelected]=R.useState(new Map()),[restoring,setRestoring]=R.useState(false),[search,setSearch]=R.useState(""),[page,setPage]=R.useState(1),[error,setError]=R.useState(""),[busy,setBusy]=R.useState(false);
    R.useEffect(()=>{let live=true;api("/api/analytics").then(c=>{if(live){setCatalog(c);if(!query.sourceId)setChoice(old=>({...old,sourceId:c.sources[0]?.id??""}));}}).catch(e=>live&&setError(e.message));return()=>{live=false;};},[]);
    const dailyChoice=!annual&&!!catalog?.sources?.find(s=>s.id===choice.sourceId)?.columns.some(c=>c.formula&&choice.keys?.includes(c.key));
    R.useEffect(()=>{let live=true;setData(null);setSelected(new Map());setPage(1);if(choice.sourceId)api("/api/analytics?id="+encodeURIComponent(choice.sourceId)+(dailyChoice?"":"&raw=1")).then(d=>live&&setData(d)).catch(e=>live&&setError(e.message));return()=>{live=false;};},[choice.sourceId,dailyChoice]);
    R.useEffect(()=>{const old=document.activeElement;root.current?.focus();const key=e=>{if(e.key==="Escape"&&!busy){if(root.current?.querySelector("[data-point-selection-box]"))return;e.stopPropagation();onClose();}if(e.key==="Tab"){const nodes=[...root.current.querySelectorAll('button:not(:disabled),input,select,[tabindex="0"]')],first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};root.current?.addEventListener("keydown",key);return()=>{root.current?.removeEventListener("keydown",key);old?.focus?.();};},[busy]);
    const known=R.useMemo(()=>new Set((catalog?.excludedPoints??[]).map(A.identity)),[catalog]);
    const activeKeys=R.useMemo(()=>{const keys=choice.keys?.filter(k=>data?.columns.some(c=>c.key===k))??[];return keys.length?keys:data?.columns.slice(0,1).map(c=>c.key)??[];},[data,choice.keys]);
    const range=R.useMemo(()=>{try{return {rows:data?M.select(data.points,{...choice,group:choice.group??"*"}).map(row=>{if(!row.excludedValues)return row;const restored=original(row);delete restored.excludedValues;return restored;}):[],error:""};}catch(e){return {rows:[],error:e.message};}},[data,choice]),rows=range.rows,rangeError=range.error;
    const observations=R.useMemo(()=>{const result=[];for(const row of rows)for(const key of activeKeys)if(M.finite(row.values[key])){const point=A.observation(choice.sourceId,row,key),id=A.identity(point);if(known.has(id)===restoring)result.push({id,point,row,key});}return result;},[rows,activeKeys,known,restoring,choice.sourceId]);
    const flagged=R.useMemo(()=>{
      if(!annual||restoring)return [];
      const ids=new Set(annual.anomalies.map(row=>A.identity(A.observation(query.sourceId,row,query.keys[0]))));
      return observations.filter(o=>ids.has(o.id));
    },[annual,restoring,observations,query]);
    const candidates=observations.filter(o=>(P.date(o.point.time)+" "+o.point.group+" "+o.point.value+" "+(data.columns.find(c=>c.key===o.key)?.label??"")).toLowerCase().includes(search.toLowerCase())),pages=Math.max(1,Math.ceil(candidates.length/50)),current=Math.min(page,pages),visible=candidates.slice((current-1)*50,current*50);
    function toggle(row,key){const point=A.observation(choice.sourceId,row,key),id=A.identity(point);if(!M.finite(point.value)||known.has(id)!==restoring)return;setSelected(old=>{const next=new Map(old);next.has(id)?next.delete(id):next.set(id,point);return next;});}
    function selectBox(points){if(busy)return;setSelected(old=>{const next=new Map(old);for(const {row,key}of points){const point=A.observation(choice.sourceId,row,key),id=A.identity(point);if(M.finite(point.value)&&known.has(id)===restoring)next.set(id,point);}return next;});}
    async function commit(){setBusy(true);setError("");try{AccountAuth.assertWorkspace(namespace);const value=await api("/api/analytics","PUT",{action:restoring?"restore-points":"exclude-points",points:[...selected.values()],expectedExclusionRevision:catalog.exclusionRevision});AccountAuth.assertWorkspace(namespace);setCatalog(old=>({...old,...value}));setSelected(new Map());onClose();}catch(e){setError(e.message);}finally{setBusy(false);}}
    const preview=R.useMemo(()=>rows.map(row=>{const values={...row.values};for(const key of activeKeys){const id=A.identity(A.observation(choice.sourceId,row,key));if(!restoring&&known.has(id))values[key]=null;}return {...row,values};}),[rows,activeKeys,known,restoring,choice.sourceId]);
    const modeChange=value=>{setRestoring(value);setSelected(new Map());setPage(1);};
    return h("div",{className:"point-editor-backdrop"},h("section",{className:"point-editor panel",role:"dialog","aria-modal":true,"aria-label":"自选异常点",tabIndex:-1,ref:root},
      h("div",{className:"analysis-figure-head"},h("div",null,h("h2",null,"自选异常点"),h("p",{className:"small muted"},"拖动鼠标框选多个异常点，也可点击读数或勾选明细，再确认。排除会同步到本账号各处图表和实时统计；原始数据、公式输入和已生成月报快照保留。")),h("button",{className:"button",disabled:busy,onClick:onClose},"关闭")),
      h("div",{className:"analysis-fields"},queries?.length>1&&h("label",{className:"analysis-field"},h("span",null,"异常点分析范围"),h("select",{"aria-label":"异常点分析范围",defaultValue:"",disabled:busy,onChange:e=>{if(e.target.value!==""){setChoice(queries[Number(e.target.value)]);setSelected(new Map());setPage(1);}}},h("option",{value:""},"当前图表范围"),...queries.map((q,i)=>h("option",{key:i,value:String(i)},i===0?"之前数据范围":"之后数据范围")))),h("label",{className:"analysis-field"},h("span",null,"异常点数据来源"),h("select",{"aria-label":"异常点数据来源",value:choice.sourceId??"",disabled:busy||!!annual,onChange:e=>{const q=queries?.find(q=>q.sourceId===e.target.value);setChoice(q??{sourceId:e.target.value,keys:[],allGroups:true});setSelected(new Map());}},...(catalog?.sources??[]).map(s=>h("option",{key:s.id,value:s.id},s.name)))),
      h("label",{className:"analysis-field"},h("span",null,"异常点指标"),h("select",{"aria-label":"异常点指标",value:activeKeys[0]??"",disabled:busy||!!annual,onChange:e=>{setChoice(old=>({...old,keys:[e.target.value]}));setSelected(new Map());setPage(1);}},...(data?.columns??[]).map(c=>h("option",{key:c.key,value:c.key},c.label+(c.unit?" / "+c.unit:""))))),
      h("label",{className:"analysis-field"},h("span",null,"查找采样时间、分组或数值"),h("input",{"aria-label":"查找异常点",value:search,disabled:busy,onChange:e=>{setSearch(e.target.value);setPage(1);}}))),
      annual&&h("div",{className:"button-row"},h("strong",null,annual.year+" 年 · "+(choice.group||"默认分组")+" · 原始采样点"),
        !restoring&&h("button",{className:"button",disabled:busy||!flagged.length,onClick:()=>selectBox(flagged)},"选中年度 IQR 异常点（"+flagged.length+"）")),
      h("div",{className:"button-row"},h("button",{className:"button","aria-pressed":!restoring,disabled:busy,onClick:()=>modeChange(false)},"选择要删除的点"),h("button",{className:"button","aria-pressed":restoring,disabled:busy,onClick:()=>modeChange(true)},"恢复已排除的点"),h("span",{role:"status"},`本范围 ${observations.length} 个${restoring?"已排除":"可选"}读数 · 已选择 ${selected.size} 个`)),
      [error,rangeError].filter(Boolean).map((message,i)=>h("p",{key:i,role:"alert",className:"error-banner"},message)),
      data&&!rangeError&&h("div",{className:"analysis-svg-scroll"},h(P.Boundary,{signature:JSON.stringify(choice)+restoring+selected.size},h(P.Svg,{config:{type:"line",sourceId:choice.sourceId,keys:activeKeys,palette:"coast",normalized:activeKeys.length>1,title:"异常点选择预览"},rows:restoring?rows:preview,columns:data.columns,pointSelection:{selected:new Set(selected.keys()),sourceId:choice.sourceId,onToggle:busy?()=>{}:toggle,onSelect:selectBox}}))),
      h("p",{className:"small muted"},"可重复框选以追加选择，红色空心圆为本次选择；框内全部读数均会选中。大数据绘图保留极值并抽样。明细包含全部读数，可查找并跨页选择；删除一个指标读数不会移除同一时刻的其他指标。"),
      h("div",{className:"table-wrap point-editor-table"},h("table",{className:"data-table"},h("thead",null,h("tr",null,...["选择","采样时间（北京时间）","采样分组","指标","原始值"].map(v=>h("th",{key:v},v)))),h("tbody",null,...visible.map(o=>h("tr",{key:o.id},h("td",null,h("input",{type:"checkbox","aria-label":"选择读数 "+P.date(o.point.time)+" "+o.point.group+" "+o.point.key,checked:selected.has(o.id),disabled:busy,onChange:()=>toggle(o.row,o.key)})),h("td",null,M.exactLocal(o.point.time).replace("T"," ")),h("td",null,o.point.group||"未分组"),h("td",null,data.columns.find(c=>c.key===o.key)?.label),h("td",null,P.format(o.point.value))))))),
      h("div",{className:"button-row point-editor-footer"},h("button",{className:"button",disabled:busy||current<=1,onClick:()=>setPage(current-1)},"上一页"),h("span",null,`${current} / ${pages} 页 · ${candidates.length} 个读数`),h("button",{className:"button",disabled:busy||current>=pages,onClick:()=>setPage(current+1)},"下一页"),h("button",{className:"button",disabled:busy||!selected.size,onClick:()=>setSelected(new Map())},"清空选择"),h("button",{className:"button primary",disabled:busy||!selected.size,onClick:commit},restoring?"确认恢复所选点":"确认删除所选点"))));
  }
  function LegacyTools({url,title}){let query;try{const u=new URL(url,"http://offline.local"),p=u.searchParams;query={sourceId:p.get("id"),keys:[p.get("column")],group:p.get("group")??"",allGroups:!p.has("group"),from:(p.get("from")??"").replace(" ","T"),to:(p.get("to")??"").replace(" ","T")};}catch{return null;}return query.sourceId?h(Tools,{...query,title}):null;}
  return {seed,useVersion,apply,filterRecords,recordView,rawChartData,original,Tools,LegacyTools};
})();
