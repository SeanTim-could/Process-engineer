var AnnualPage=(()=>{
 const R=Se(),h=R.createElement,A=AnnualMath,M=AnalysisMath,{Trend,Monthly,fmt}=AnnualCharts,F=Number.isFinite;
 const panel=(title,...body)=>h('section',{className:'panel'},h('h3',null,title),...body);
 const note=t=>h('p',{className:'small muted'},t),button=(t,f)=>h('button',{className:'button',onClick:f},t);
 const table=rows=>h('div',{style:{overflowX:'auto'}},h('table',null,...rows.map((row,i)=>h(i?'tbody':'thead',{key:i},h('tr',null,...row.map((v,j)=>h(i?'td':'th',{key:j},typeof v==='number'?fmt(v):v??'—')))))));
 const cards=rows=>h('div',{className:'annual-cards'},...rows.map(([label,v])=>h('div',{key:label},h('span',{className:'small muted'},label),h('strong',null,typeof v==='number'?fmt(v):v??'—'))));
 function aggregate(a,col,id,group,period){
  if(period==='raw')return a.rows.filter(p=>p.time>=a.first&&p.time<=a.last);
  if(col.formula){
   const home={datasetId:id,unitId:a.valid[0].unit,group};
   return IntervalFormulas.dailyPoints(col,{from:a.first,to:a.last+1},home,$r().state,period,true).map(p=>({time:p.time,v:p.value,day:period==='month'?new Date(p.time+28800000).getUTCMonth():Math.floor((p.time+28800000)/86400000)}));
  }
  const by=new Map();
  for(const p of a.rows){
   if(p.time<a.first||p.time>a.last)continue;
   const k=period==='day'?p.day:p.m;
   if(!by.has(k))by.set(k,{time:p.time,day:k,values:[]});
   by.get(k).values.push(p.v);
  }
  return [...by.values()].map(p=>({...p,v:M.summarize(p.values).mean}));
 }
 function totals(a,col,year){
  const range={from:A.start(year),to:A.start(year+1)},state=$r().state,items=[];
  if(IntervalFormulas.is(col)){
   const v=IntervalFormulas.evaluate(col,range,state);if(F(v.value))items.push(['区间累计公式 · '+v.unit,v.value]);
  }else if(!col.formula&&col.source!=='lims'&&col.aggregation){
   const method=col.aggregation==='auto'?lc(col).method:col.aggregation;
   if(['sum','integral','difference'].includes(method)){
    const s=Qs(a.rows,col,range),value=method==='integral'?s.coverage?.value:s.sourceValue;
    if(s.canTotal&&F(value))items.push(['年度累计 · '+(method==='integral'?xr(col.unit)?.totalUnit:col.unit),value]);
   }
  }
  const unit=a.valid[0].unit;
  const device=state.settings.units.find(u=>u.id===unit&&!u.archived);
  const records=state.records.filter(r=>r.unit===unit&&r.date.startsWith(year+'-'));
  if(device&&records.length){
   items.push(['日报覆盖天数',new Set(records.map(r=>r.date)).size]);
   for(const metric of yf(state.settings,device)){
    const value=jmCore(records,metric,device);
    if(F(value))items.push(['日报 · '+metric.label+' '+(metric.unit||''),value]);
   }
  }
  if(device?.oee){
   const o=OEEWorkspace.period(state,unit,range).current;
   if(F(o?.oee)&&o.coveredHours>0)items.push(['装置 OEE %',o.oee],['OEE 产量 t',o.actual],['OEE 数据覆盖 h',o.coveredHours],['OEE 说明',o.status||'按装置配置计算']);
  }
  return items;
 }
 function Report({a,b,from,to,col,year,id,group,pointQuery,direction}){
  const [period,set]=R.useState('raw'),[copied,copy]=R.useState('');
  const view=R.useMemo(()=>{try{return {points:aggregate(a,col,id,group,period)};}catch(e){return {error:e.message,points:[]};}},[a,col,id,group,period]);
  const points=view.points;
  // Re-bin for visualization only. The calendar-span gate, statistics and limits
  // always use original samples, even if a view contains only a few aggregates.
  const chartData=R.useMemo(()=>{
   if(period==='raw')return {a,b};
   function project(s,points){
    const valid=points.filter(p=>F(p.v)).map(p=>({...p,m:new Date(p.time+28800000).getUTCMonth()}));
    const summary=M.summarize(valid.map(p=>p.v));
    const monthly=s.monthly.map((m,i)=>{
     const pts=valid.filter(p=>p.m===i),stats=M.summarize(pts.map(p=>p.v));
     const passing=pts.filter(p=>(!F(a.lsl)||p.v>=a.lsl)&&(!F(a.usl)||p.v<=a.usl));
     return {...stats,m:i+1,points:pts,passRate:stats.n&&F(a.passRate)?100*passing.length/stats.n:null,out:stats.n?pts.filter(p=>p.v<s.lower||p.v>s.upper).length:null};
    });
    return {...s,...summary,monthly,valid};
   }
   try{return {a:project(a,points),b:b.ok?project(b,aggregate(b,col,id,group,period)):b};}
   catch(e){return {error:e.message};}
  },[a,b,period,points,col,id,group]);
  const extra=R.useMemo(()=>totals(a,col,year),[a,col,year]);
  const title=year+' · '+col.label+(col.unit?' ('+col.unit+')':'');
  const labels={mean:'平均值',median:'中位数',max:'最大值',min:'最小值',sd:'样本 SD',cv:'CV %',iqr:'IQR',passRate:'样本合格率 %',outRate:'异常率 %',Cp:'Cp',Cpk:'Cpk',Pp:'Pp',Ppk:'Ppk',bias:'目标偏差',mae:'平均绝对目标偏差'};
  const rows=[...Object.entries(labels),...Object.entries({mode:'唯一众数',range:'极差',variance:'样本方差',mad:'MAD',se:'SE',skew:'偏度',kurt:'超额峰度',spread:'P95 − P5',up:'最大正向变化',down:'最大负向变化',step:'平均绝对变化',lower:'IQR 下界',upper:'IQR 上界',high:'高异常',low:'低异常',passed:'合格数',outside:'不合格数',over:'超上限 %',under:'低于下限 %',failRate:'不合格率 %',maxDev:'最大绝对目标偏差',attainment:'目标达成率 %',good:'最长连续合格 h',bad:'最长连续不合格 h',within:'组内 σ',Cpu:'Cpu',Cpl:'Cpl',center:'偏离规格中心 %'})].map(([k,l])=>[l,a[k]]);
  rows.push(['最大值时刻',A.stamp(a.maxTime)],['最小值时刻',A.stamp(a.minTime)],['异常点数',a.anomalies.length]);
  const quantiles=[1,5,10,25,50,75,90,95,99].map(p=>['P'+p+({25:' · Q1',50:' · Q2',75:' · Q3'}[p]||''),a['P'+p]]);
  const months=[['月','N','平均','最大','最小','Q1','中位数','Q3','SD','CV %','合格 %','异常数','覆盖 %','环比 %'],...a.monthly.map(m=>[m.m+' 月',...['n','mean','max','min','q1','median','q3','sd','cv','passRate','out','coverage','mom'].map(k=>m.n?m[k]:'')])];
  const compare=[['指标','本年','上年同期','变化量','变化 %','判断']];
  if(b.ok)for(const [k,l] of Object.entries(labels)){
   const v=a[k],w=b[k],delta=F(v)&&F(w)?v-w:null;
   const percent=['cv','passRate','outRate'].includes(k)||(/%|％/.test(col.unit)&&!['Cp','Cpk','Pp','Ppk'].includes(k));
   let gain=null;
   if(F(delta)){
    if(['mean','median','max','min'].includes(k))gain=F(a.score(v))?a.score(v)-a.score(w):null;
    else if(k==='bias')gain=Math.abs(w)-Math.abs(v);
    else gain=['sd','cv','iqr','outRate','mae'].includes(k)?-delta:delta;
   }
   compare.push([l,v,w,F(delta)&&percent?fmt(delta)+' 个百分点':delta,F(delta)&&w?100*delta/Math.abs(w):null,!F(gain)?'—':gain>0?'改善':gain<0?'恶化':'持平']);
  }
  const month=(k,order)=>{const r=a.rank(k,order);return r&&(!['gain','out'].includes(k)||r[k]*order>0)?r.m+' 月':null;};
  const rankings=[['均值最高','mean',1],['均值最低','mean',-1],['波动最大','sd',1],['最稳定','sd',-1],['合格率最高','passRate',1],['合格率最低','passRate',-1],['改善最大','gain',1],['恶化最大','gain',-1]].map(([l,k,o])=>[l,month(k,o)]);
  const peak=Math.max(...a.monthly.map(m=>m.out||0)),hot=a.monthly.filter(m=>m.out===peak).map(m=>m.m+'月').join('、');
  const summary=title+'，共 '+a.n+' 个有效样本，平均值 '+fmt(a.mean)+'，中位数 '+fmt(a.median)+'，中间 50% 位于 '+fmt(a.q1)+' 至 '+fmt(a.q3)+'。样本标准差 '+fmt(a.sd)+(b.ok?'，上年同期为 '+fmt(b.sd)+'，均值变化 '+fmt(a.mean-b.mean)+(compare[1][5]!=='—'?'，按所选方向判定为'+compare[1][5]:''):'')+'。'+
   (F(a.passRate)?'样本合格率 '+fmt(a.passRate)+'%'+(b.ok?'，同比变化 '+fmt(a.passRate-b.passRate)+' 个百分点':'')+'。':'')+
   (month('sd',1)?'符合排名条件的月份中，'+month('sd',1)+'标准差最高，'+month('sd',-1)+'最低。':'')+
   '按年度 IQR 识别出 '+a.anomalies.length+' 个异常点。'+(peak?'建议优先核对 '+hot+' 的采样和运行记录。':'');
  const csv=()=>{
   const lines=[['年度',year],['指标',col.label],['单位',col.unit],['分组',group],['有效数',a.n],['起始',A.stamp(a.first)],['结束',A.stamp(a.last)],['有效天数',a.days],['覆盖 %',a.coverage],['缺失',a.missing],['剔除',a.excluded],['LSL',a.lsl],['USL',a.usl],['Target',a.target],...rows,...extra,...quantiles,[],...months,[],...compare,[],['北京时间','原值','相邻有效点变化','异常'],...a.valid.map((p,i)=>[A.stamp(p.time),p.v,a.changes[i-1]?.delta,p.v>a.upper?'高':p.v<a.lower?'低':''])];
   const cell=v=>'"'+(typeof v==='string'?v.replace(/^[=+@-]/,"'$&").replaceAll('"','""'):F(v)?v:'')+'"';
   AnalysisPlots.download('\uFEFF'+lines.map(r=>r.map(cell).join(',')).join('\r\n'),title+'-年度分析.csv','text/csv;charset=utf-8');
  };
  const granularity=h('div',{className:'button-row'},...Object.entries({raw:'原始时间点',day:'按日',month:'按月'}).map(([k,l])=>h('button',{className:'button '+(period===k?'primary':''),onClick:()=>set(k)},l)));
  const controls=h('div',{className:'button-row'},granularity,button('导出年度 CSV',csv));
  const chart=(kind,title)=>!chartData.error&&chartData.a.n?h(Monthly,{kind,pointQuery:['mean','sd','passRate','yoy'].includes(kind)?pointQuery:null,title:title+' · '+({raw:'原始点',day:'日均',month:'月均'}[period]),...chartData}):null;
  return h(R.Fragment,null,
   view.error&&h('p',{role:'alert'},view.error),h(Trend,{a,title:title+' · 年度运行趋势 · '+({raw:'原始时间点',day:'按日',month:'按月'}[period]),points,controls,pointQuery}),
   note('右上角的删除异常点工具可框选、勾选、批量选择或恢复本年原始读数，确认后同步影响其他分析。红点为超出年度 IQR 界限的显示值。参考线始终取全年有效样本。大数据按像素保留极值，缺失处断线。公式按日、月先聚合各输入，再计算。'),
   panel('年度分析总结',h('p',null,summary),button(copied||'复制总结',async()=>{try{await navigator.clipboard.writeText(summary);copy('已复制');}catch{copy('请选中文字复制');}})),
   extra.length>0&&panel('生产经营 · 年度汇总',cards(extra),note('日报按当前装置的全年已有记录独立汇总，综合收率及单耗按原有累计口径计算。OEE 沿用装置设置与损失记录，数据覆盖时长不代表运行时长。')),
   panel('分位数 · 线性插值',cards(quantiles)),
   panel('统计、稳定性与过程能力',cards(rows),note(!F(a.lsl)||!F(a.usl)?'过程能力需要双侧规格。':!a.within||!a.sd?'有效相邻点不足或标准差为零，对应能力指数不可用。':'Cp / Cpk 使用平均移动极差 ÷ 1.128，Pp / Ppk 使用整体样本标准差。'),
   note('合格率按样本数统计，单侧规格仅检查已设置侧。目标达成按 ≥、≤、精确命中或双侧区间判断。连续时长仅报告无缺口等间隔样本的首末时间差。'),
   h('details',null,h('summary',null,'异常点时间与读数 · '+a.anomalies.length),table([['北京时间','值'],...a.anomalies.slice(0,100).map(p=>[A.stamp(p.time),p.v])]),note('前 100 个，完整异常标记与相邻变化见 CSV。'))),
   panel('月度对比',table(months),note('排名要求单月至少 10 个有效样本且覆盖率 ≥ 50%。环比排名要求两个月均达标。区间方向按合格率变化，其他按月均值评价。'),cards(rankings)),
   panel('年度同比',note('上年同期 '+A.stamp(from)+' 至 '+A.stamp(to)+'。按相同日历窗口筛选，实际采样覆盖可能不同。'),b.ok?table(compare):'暂无可比数据'),
   panel('月度与分布图',granularity,note('图形按所选粒度重新分组。统计表和年度异常界限保留原始样本口径。按月展示时每月仅一个均值，月内标准差不可计算。'),chartData.error||null),
   chart('mean','月度平均值'),chart('box','月度箱线图'),chart('hist','年度分布 · 样本数'),chart('sd','月度标准差'),chart('passRate','月度合格率 %'),chart('out','月度异常点数'),b.ok&&chart('yoy','同期月均值对比'));
 }
 return function AnnualPage({refreshKey,onImport,api,Field,Select}){
  const [sources,list]=R.useState([]),[error,fail]=R.useState(''),[c,save]=AnalysisDrafts.usePart('annual','config',{keys:[],sourceId:''});
  const update=patch=>save(old=>({...old,sourceId:id,keys:key?[key]:[],group,...patch})),reset={year:'',target:'',lsl:'',usl:'',direction:''};
  const version=PointExclusions.useVersion();
  R.useEffect(()=>{let live=true;api('/api/analytics').then(v=>{if(live){AnalysisDrafts.seed(v.drafts);list(v.sources);}}).catch(e=>fail(e.message));return()=>{live=false;};},[refreshKey,version]);
  const source=sources.find(s=>s.id===c.sourceId)||sources[0],id=source?.id,col=source?.columns.find(v=>v.key===c.keys[0])||source?.columns[0],key=col?.key;
  const points=R.useMemo(()=>{
   if(!key)return [];
   const state=$r().state;
   const rows=state.datasets[id]?FormulaDailyData.observations(state,id,col):DataAnalysis.series(state,id).points;
   return AnalysisPointMath.apply(id,rows,state.analytics?.excludedPoints??[]).filter(p=>Object.hasOwn(p.values,key));
  },[source,key,version]);
  const groups=R.useMemo(()=>[...new Set(points.map(p=>p.group))],[points]),group=groups.includes(c.group)?c.group:groups[0];
  const years=R.useMemo(()=>A.prepare(points,key,group),[points,key,group]),available=[...years.keys()].sort((a,b)=>b-a);
  const year=years.has(+c.year)?+c.year:available.find(y=>years.get(y).some(p=>F(p.v)))||available[0];
  const result=R.useMemo(()=>{try{
   const opts={...M.limits(c.lsl,c.usl),target:c.target?Number(c.target):null,direction:c.direction};
   return A.compare(years,key,year,opts);
  }catch(e){return {error:e.message};}},[years,key,year,c.lsl,c.usl,c.target,c.direction]);
  const select=(label,value,pairs,onChange)=>h(Select,{label,value:value??'',options:pairs.map(([value,label])=>({value,label})),onChange});
  const input=(label,k)=>h(Field,{label,type:'number',step:'any',value:c[k]??'',onChange:e=>update({[k]:e.target.value})});
  const a=result.a;
  const pointQuery={key:JSON.stringify([id,key,group,year]),sourceId:id,keys:[key],group,allGroups:false,from:year+'-01-01',to:year+'-12-31',annual:{year,anomalies:a?.anomalies??[]}};
  const before=R.useMemo(()=>a?.excluded?M.summarize(years.get(year).map(p=>p.off?p.excludedValues[key]:p.v)):null,[a,years,year,key]);
  return h('div',{className:'analysis-workbench annual-analysis'},h(AnalysisDrafts.Notice,{mode:'annual'}),
   panel('数据与评价标准',source&&col?h('div',{className:'analysis-fields'},
    select('装置与数据来源',id,sources.map(s=>[s.id,s.name]),sourceId=>update({...reset,sourceId,keys:[],group:''})),
    select('年度指标',key,source.columns.map(v=>[v.key,v.label+(v.formula?' · 公式':v.source==='lims'?' · LIMS':'')]),k=>update({...reset,sourceId:id,keys:[k],group:''})),
    select('采样分组',group,groups.map(g=>[g,g||'默认分组']),group=>update({...reset,sourceId:id,keys:[key],group})),
    select('分析年度',String(year),available.map(y=>[String(y),y+' 年']),year=>update({year,sourceId:id,keys:[key],group})),
    input('目标值 Target','target'),input('规格下限 LSL','lsl'),input('规格上限 USL','usl'),
    select('评价方向',c.direction,[['','仅描述'],['up','越高越好'],['down','越低越好'],['near','越接近目标越好'],['range','保持在指定范围']],direction=>update({direction}))):button('导入数据',onImport)),
   error||result.error?h('p',{className:'error-banner'},error||result.error):!source?note('请选择或导入可分析的数据。'):h(R.Fragment,null,
    year&&!a.ok&&h(PointExclusions.Tools,pointQuery),
    before&&table([['剔除对比','有效样本','平均值','中位数','样本 SD'],['剔除前',before.n,before.mean,before.median,before.sd],['剔除后',a.n,a.mean,a.median,a.sd]]),
    cards([['实际开始 · 北京时间',A.stamp(a.first)],['实际结束 · 北京时间',A.stamp(a.last)],['覆盖月份',a.months],['有效天数',a.days],['有效样本 N',a.n],['缺失记录',a.missing],['已剔除',a.excluded],['数据覆盖率 %',a.coverage]]),
    col?.formula&&note('公式频率 · '+(FormulaFrequency.isSampled(col.formula)?'跟随 '+(source.columns.find(v=>v.key===col.formula.frequency.feedKey)?.label??col.formula.frequency.feedKey)+' 原始采样点，LIMS 有效期 '+col.formula.frequency.limsValidMinutes+' 分钟':'沿用原公式默认频率')),
    note('数据覆盖率为有有效读数的日期数除以全年天数，不代表装置运行率。缺失仅计已记录空值。'),
    !a.ok?h('p',{className:'analysis-notice'},'当前有效数据时间跨度不足要求，年度数据分析需要超过6个月的有效数据。'):h(Report,{key:id+key+group+year,...result,col,year,id,group,pointQuery,direction:c.direction})));
 };
})();
