"""Embed the analysis workspace and its guarded integration points."""
from pathlib import Path
import base64
import re
import importlib.util
import json

ROOT=Path(__file__).resolve().parents[1]
START='/* data-analysis:start */'
END='/* data-analysis:end */'

def render(html):
    match=re.search(r'(<script[^>]+src="data:text/javascript;base64,)([^"]+)',html)
    if not match:raise ValueError('Standalone script not found')
    js=base64.b64decode(match[2]).decode()
    surface_spec=importlib.util.spec_from_file_location('surface_sync',ROOT/'scripts/sync-surface.py')
    surface=importlib.util.module_from_spec(surface_spec);surface_spec.loader.exec_module(surface)
    js=js.replace('["batches","annual","timeseries","capability","plotting"','["timeseries","capability","plotting"').replace('["annual","timeseries","capability","plotting"','["timeseries","capability","plotting"').replace('c==="annual"?"年度数据分析":',"").replace('c==="annual"?"按自然年查看分布、波动与同期表现。":',"")
    js=js.replace('c==="batches"?"导入批次":','').replace('c==="batches"?"检查写入范围，按批次撤销导入。":','')
    js=surface.prepare(js)
    pca_hooks=[
      ('else if(r.pathname==="/api/analytics")', 'else if(r.pathname==="/api/pca"){a=await PCAWorkspace.request(e)}else if(r.pathname==="/api/analytics")'),
      ('c==="dashboard"&&(0,B.jsx)(Dashboard.Page,', 'c==="pca"&&(0,B.jsx)(PCAPage.Page,{refreshKey:Sr}),c==="dashboard"&&(0,B.jsx)(Dashboard.Page,'),
      ('"live-data","dashboard"].includes(c),zs=', '"live-data","dashboard","pca"].includes(c),zs='),
      ('t=B1("production",["live-data","excel-sync","dashboard"].includes(c),c)', 't=B1("production",["live-data","excel-sync","dashboard","pca"].includes(c),c)'),
      ('["/api/series","/api/live-data","/api/formula-health","/api/dashboard"].includes(r.pathname)', '["/api/series","/api/live-data","/api/formula-health","/api/dashboard","/api/pca"].includes(r.pathname)'),
    ]
    for old,new in pca_hooks:
        if new in js:js=js.replace(new,old)
    navigation_hooks=[
      ('function B1(e="production",suspendSeries=false)', 'function B1(e="production",suspendSeries=false,viewPage=e==="lims"?"lims":"overview")'),
      ('t=B1("production",["live-data","excel-sync","dashboard"].includes(c))', 't=B1("production",["live-data","excel-sync","dashboard"].includes(c),c)'),
      ('ViewDefaults.useOpeningRange(c,t.ready,t.updateView);', '/* page-range:owned-by-workspace */'),
      ('},[b]);let S=t.datasets.find', '},[b]);ViewDefaults.useOpeningRange(viewPage,a,x,t.view,e);let S=t.datasets.find'),
      ('T=ZK(I?{...j,sourceId:I,from:"",to:"",group:""', 'T=ZK(I&&I!==j.sourceId?{...j,sourceId:I,from:"",to:"",group:""'),
      ('[f,d]=(0,pr.useState)(()=>Dx("")),[m,h]=(0,pr.useState)(()=>Dx(""))', '[f,d]=ViewDefaults.useState("relationship:x",()=>Dx("")),[m,h]=ViewDefaults.useState("relationship:y",()=>Dx(""))'),
      ('[G,j]=(0,pr.useState)(""),[H,T]=(0,pr.useState)("minute"),[_,L]=(0,pr.useState)("0")', '[G,j]=(0,pr.useState)(""),[H,T]=ViewDefaults.useState("relationship:alignment","minute"),[_,L]=ViewDefaults.useState("relationship:lag","0")'),
      ('I(ViewDefaults.range().from),j(ViewDefaults.range().to)', 'let rememberedRange=ViewDefaults.read("relationship-range:"+te)??ViewDefaults.range();I(rememberedRange.from),j(rememberedRange.to)'),
      ('let Qt=(0,pr.useMemo)(()=>{if(!ie||!ne||!Ge', 'ViewDefaults.useRemember("relationship-range:"+te,{from:z,to:G},ie&&S===te);let Qt=(0,pr.useMemo)(()=>{if(!ie||!ne||!Ge'),
      ('[i,o]=(0,Nn.useState)(Pd),[s,l]', '[i,o]=ViewDefaults.useState("comparison",Pd),[s,l]'),
      ('let L={...(_.comparison??Pd()),...ViewDefaults.range(),lines:(_.comparison??Pd()).lines.map(line=>({...line,from:"",to:""}))}', 'let L=ViewDefaults.read("comparison")??{...(_.comparison??Pd()),...ViewDefaults.range(),lines:(_.comparison??Pd()).lines.map(line=>({...line,from:"",to:""}))}'),
    ]
    for old,new in navigation_hooks:
        if new in js:js=js.replace(new,old)
    memory_hooks=[
      ('let pointVersion=PointExclusions.useVersion();let[t,r]', 'let pointVersion=PointExclusions.useVersion();let workspaceMemory=WorkspaceMemory.useStore(e);let[t,r]'),
      ('let G={...v.current,...I};v.current=G', 'let G={...v.current,...I};workspaceMemory.remember(G);v.current=G'),
      ('async I=>{try{let G=await Vo("GET",void 0,"?scope="+e)', 'async I=>{workspaceMemory.clear();try{let G=await Vo("GET",void 0,"?scope="+e)'),
      ('if(!S||suspendSeries){d(""),c(null),l([]),h(!1);return}let I=new AbortController', 'if(!S||suspendSeries){d(""),c(null),l([]),h(!1);return}let cached=workspaceMemory.get(S.id,p+":"+pointVersion+":"+workspaceMemory.version);if(cached){l(cached.points);c(cached.dataset);d(S.id);h(!1);return}let I=new AbortController'),
      ('.then(G=>{I.signal.aborted||(l(G.points),c(G.dataset),d(S.id))})', '.then(G=>{I.signal.aborted||(workspaceMemory.put(S.id,p+":"+pointVersion+":"+workspaceMemory.version,G),l(G.points),c(G.dataset),d(S.id))})'),
      ('[S?.id,p,pointVersion,suspendSeries]);', '[S?.id,p,pointVersion,suspendSeries,workspaceMemory.version]);'),
      ('w=I=>{let G=t.datasets.find(j=>j.role==="ledger"&&j.unitIds.includes(I))??t.datasets.find(j=>j.role!=="archive"&&j.unitIds.includes(I));x(G?{unitId:I,sourceId:G.id,...Rn(G),group:G.groups[0]??""}:{unitId:I,sourceId:"raw",...ViewDefaults.range(),group:""})}', 'w=I=>{let G=t.datasets.find(j=>j.role==="ledger"&&j.unitIds.includes(I))??t.datasets.find(j=>j.role!=="archive"&&j.unitIds.includes(I));x(workspaceMemory.select(I,G,G?{unitId:I,sourceId:G.id,...Rn(G),group:G.groups[0]??""}:{unitId:I,sourceId:"raw",...ViewDefaults.range(),group:""}))}'),
      ('let D=f===S?.id?s:[],z=S?to({dataset:u??S,points:D},e).points:[];', 'let cachedSeries=S&&!suspendSeries?workspaceMemory.get(S.id,p+":"+pointVersion+":"+workspaceMemory.version):null;let D=f===S?.id?s:cachedSeries?.points??[],z=S?to({dataset:f===S.id?u??S:cachedSeries?.dataset??S,points:D},e).points:[];'),
      ('fullDataset:f===S?.id?u:null,ready:a,error:i,loading:m||!!S&&f!==S.id', 'fullDataset:f===S?.id?u:cachedSeries?.dataset??null,ready:a,error:i,loading:!cachedSeries&&(m||!!S&&f!==S.id)'),
      ('WorkspaceFiles.changed(t.revision+1);', 'WorkspaceMemory.changed(r.pathname,t.state.analytics?.exclusionRevision!==n.state.analytics?.exclusionRevision);WorkspaceFiles.changed(t.revision+1);'),
    ]
    for old,new in memory_hooks:
        if new in js:js=js.replace(new,old)
    dashboard_hooks=[
      ('var B=oe(yt(),1),w$=[...LiveData.pages,...ExcelSync.pages,...DataAnalysis.pages,', 'var B=oe(yt(),1),w$=[...Dashboard.pages,...LiveData.pages,...ExcelSync.pages,...DataAnalysis.pages,'),
      ('else if(r.pathname==="/api/live-data")', 'else if(r.pathname==="/api/dashboard"){a=await Dashboard.request(e)}else if(r.pathname==="/api/live-data")'),
      ('c==="live-data"&&(0,B.jsx)(LiveData.Page,', 'c==="dashboard"&&(0,B.jsx)(Dashboard.Page,{refreshKey:Sr}),c==="live-data"&&(0,B.jsx)(LiveData.Page,'),
      ('jsx)("h1",{children:c==="live-data"?', 'jsx)("h1",{children:c==="dashboard"?"Dashboard · 我的看板":c==="live-data"?'),
      ('className:"page-description",children:c==="live-data"?', 'className:"page-description",children:c==="dashboard"?"自选PI实时和Excel指标图，集中查看，保存你的图表布局。":c==="live-data"?'),
      ('"plotting","excel-sync","live-data"].includes(c),zs=', '"plotting","excel-sync","live-data","dashboard"].includes(c),zs='),
      ('["live-data","excel-sync"].includes(c)', '["live-data","excel-sync","dashboard"].includes(c)'),
      ('["/api/series","/api/live-data","/api/formula-health"].includes(r.pathname)', '["/api/series","/api/live-data","/api/formula-health","/api/dashboard"].includes(r.pathname)'),
      ('AnalysisDrafts.reset(n.state.analytics?.drafts);ExcelSync.reset();', 'AnalysisDrafts.reset(n.state.analytics?.drafts);ExcelSync.reset();Dashboard.notify();'),
      ('className:"panel auto-chart-card","data-column-key":e.key,children:[(0,ue.jsx)(PointExclusions.LegacyTools,{url:o,title:e.label}),', 'className:"panel auto-chart-card","data-column-key":e.key,children:[(0,ue.jsx)(Dashboard.LegacyPin,{url:o,title:e.label}),(0,ue.jsx)(PointExclusions.LegacyTools,{url:o,title:e.label}),'),
    ]
    for old,new in dashboard_hooks:
        if new in js:js=js.replace(new,old)
    code='\n'.join((ROOT/'frontend'/name).read_text() for name in ['vendor/tiny-pinyin.js','surface.js','calendar-overlay.js','form-controls.js','comparison-chart.js','metric-modules.js','unit-removal.js','metric-removal.js','workspace-memory.js','overview-cards.js','view-defaults.js','analysis-math.js','period-math.js','analysis-point-math.js','formula-syntax.js','import-values.js','daily-flow.js','interval-formulas.js','formula-frequency.js','formula-daily-data.js','chart-axes.js','analysis-plots.js','period-comparison.js','yearly-means.js','point-exclusions.js','analysis-drafts.js','capability-math.js','pca-math.js','pca-data.js','pca-workspace.js','pca-charts.js','pca-timeline.js','pca-data-view.js','pca-page.js','capability-split-chart.js','capability-reports.js','process-capability.js','pi-daily.js','live-series.js','oee-math.js','oee-workspace.js','oee-view.js','live-chart.js','live-page.js','live-data.js','formula-health.js','excel-sync.js','annual-math.js','annual-charts.js','annual-page.js','import-batches.js','data-analysis.js','dashboard-totals.js','dashboard-overlay.js','dashboard.js','dashboard-page.js'])
    code=code.replace('/*ENGLISH_UI*/{}',(ROOT/'frontend/english-ui.json').read_text())
    block=START+'\n'+code+'\n'+END
    if START in js:
        js=js[:js.index(START)]+block+js[js.index(END)+len(END):]
    else:
        def replace(old,new):
            nonlocal js
            if js.count(old)!=1:raise ValueError('Analysis integration marker missing: '+old[:100])
            js=js.replace(old,new)
        replace('var B=oe(yt(),1),w$=[',block+'var B=oe(yt(),1),w$=[...DataAnalysis.pages,')
        replace('comparison:Pd(),profile:zd(),fileLinks:[]','analytics:{version:1,revision:0,charts:[]},comparison:Pd(),profile:zd(),fileLinks:[]')
        replace('settings:r,records:t.records,reports:t.reports','analytics:DataAnalysis.normalize(t.analytics),settings:r,records:t.records,reports:t.reports')
        replace('else if(r.pathname==="/api/offline/merge"','else if(r.pathname==="/api/analytics"){a=await DataAnalysis.request(e)}else if(r.pathname==="/api/offline/merge"')
        replace('Ri=c==="profile"||c==="files"||c==="documents"','Ri=c==="profile"||c==="files"||c==="documents"||["timeseries","capability","plotting"].includes(c)')
        replace('jsx)("h1",{children:c==="documents"?', 'jsx)("h1",{children:c==="timeseries"?"把每一次波动，看得更清楚。":c==="capability"?"用数据，比较调整前后的能力。":c==="plotting"?"选好数据，画出你的工艺视角。":c==="documents"?')
        # The page description uses the same leading condition but a separate class.
        replace('className:"page-description",children:c==="documents"?', 'className:"page-description",children:["timeseries","capability","plotting"].includes(c)?"选择真实数据，查看时序、比较能力，或保存常用图表。":c==="documents"?')
        start=js.index('(0,B.jsx)("p",{className:"nav-caption",children:')
        end=js.index('(0,B.jsxs)("div",{className:"sidebar-bottom"',start)
        js=js[:start]+'(0,B.jsx)(DataAnalysis.Nav,{items:w$,current:c,onSelect:Fi,reportCount:vt?g.length+t.metricReports.length:0}),'+js[end:]
        replace('$e&&c==="lims"&&(0,B.jsx)(NN,', '["timeseries","capability","plotting"].includes(c)&&(0,B.jsx)(DataAnalysis.Page,{mode:c,refreshKey:Sr,onImport:()=>{He(null),z(!0)}},c),$e&&c==="lims"&&(0,B.jsx)(NN,')

    # Canonicalize the small original-bundle integration before existing hooks.
    light_hooks=[
      ('function B1(e="production"){let pointVersion=', 'function B1(e="production",suspendSeries=false){let pointVersion='),
      ('if(!S){d(""),c(null),l([]),h(!1);return}let I=new AbortController', 'if(!S||suspendSeries){d(""),c(null),l([]),h(!1);return}let I=new AbortController'),
      ('[S?.id,p,pointVersion]);', '[S?.id,p,pointVersion,suspendSeries]);'),
      ('function zN(){PointExclusions.useVersion();let e=Lu(),t=B1(),{unitId:r,month:a}=t.view,n=he=>t.selectUnit(he),i=he=>t.updateView({month:he,...t.dataset?{}:ni(he)}),[o,s]=(0,It.useState)(null),[l,u]=(0,It.useState)(null),[c,f]=(0,It.useState)(window.__WORKBENCH_LOCAL__?.view==="documents"?"documents":"overview"),',
       'function zN(){PointExclusions.useVersion();let[c,f]=(0,It.useState)(window.__WORKBENCH_LOCAL__?.view==="documents"?"documents":"overview"),e=Lu(),t=B1("production",["live-data","excel-sync"].includes(c)),{unitId:r,month:a}=t.view,n=he=>t.selectUnit(he),i=he=>t.updateView({month:he,...t.dataset?{}:ni(he)}),[o,s]=(0,It.useState)(null),[l,u]=(0,It.useState)(null),'),
    ]
    for old,new in light_hooks:
        if new in js:js=js.replace(new,old)

    # Stage-only chunks never touch stored records. Avoid reloading/cloning every
    # device's history for each 1,000-row transport packet.
    old='async function Wwe(e){try{AccountAuth.assertWorkspace();let t=await KG();'
    new='async function Wwe(e){try{AccountAuth.assertWorkspace();let excelAction;if(new URL(e.url).pathname==="/api/excel-sync"&&e.method==="POST"){const chunk=await Ha(e.clone());excelAction=chunk.action;if(["rows","cancel"].includes(chunk.action))return ExcelSync.stage(chunk);}let t=await KG();'
    if old in js:js=js.replace(old,new)
    if new not in js:raise ValueError('Excel staging route marker missing')
    confirm_old='await ZG(n.state,t.revision);PointExclusions.seed(n.state.analytics);'
    confirm_new='await ZG(n.state,t.revision);if(r.pathname==="/api/excel-sync"&&excelAction==="commit"||["/api/live-data","/api/formula-health","/api/calculations","/api/settings","/api/offline/restore"].includes(r.pathname))FormulaHealth.confirm(t.revision+1);PointExclusions.seed(n.state.analytics);'
    js=js.replace(confirm_new,confirm_old)

    # Upgrade the former synchronous PI read route before applying guarded hooks.
    # A handler must finish before Wwe checks dirty state and commits IndexedDB.
    js=js.replace('a=LiveData.request(e)', 'a=await LiveData.request(e)')
    live_route='else if(r.pathname==="/api/live-data"){a=await LiveData.request(e)}'
    while live_route+live_route in js:js=js.replace(live_route+live_route,live_route)

    # Guarded upgrades of the original bundle: keep source records and formula
    # inputs intact, mask only chart/summary views, and refresh existing hooks.
    def hook(old,new):
        nonlocal js
        if new in js:return
        if old not in js:
            if new not in js:raise ValueError('Enhancement integration marker missing: '+old[:90])
            return
        if js.count(old)!=1:raise ValueError('Ambiguous enhancement marker: '+old[:90])
        js=js.replace(old,new)
    hook('function l3(e){let t=e.trim()', 'function l3(e){let t=FormulaSyntax.normalize(e).trim()')
    hook('function jm(e,t,r){if(!e.length)', 'function jm(e,t,r){return jmCore(typeof PointExclusions!=="undefined"?PointExclusions.filterRecords(e,t,r):e,t,r)}function jmCore(e,t,r){if(!e.length)')
    hook('VG(t.state);Eu.profile=', 'VG(t.state);PointExclusions.seed(t.state.analytics);LiveData.seed(t.state);Eu.profile=')
    hook('await ZG(n.state,t.revision);if(r.pathname', 'await ZG(n.state,t.revision);PointExclusions.seed(n.state.analytics);LiveData.seed(n.state);if(r.pathname')
    hook('function B1(e="production"){let[t,r]', 'function B1(e="production"){let pointVersion=PointExclusions.useVersion();let[t,r]')
    hook('()=>I.abort()},[S?.id,p]);', '()=>I.abort()},[S?.id,p,pointVersion]);')
    hook('onDatasetChange:u,onChanged:c}){let[f,d]', 'onDatasetChange:u,onChanged:c}){let pointVersion=PointExclusions.useVersion();let[f,d]')
    hook('[p,r,v,ne?.id,e]),He=', '[p,r,v,ne?.id,e,pointVersion]),He=')
    hook('s),u=l.dataset,c=l.points,f=t.get("from")', 's),u=l.dataset,c=t.get("format")==="csv"?l.points.map(PointExclusions.original):PointExclusions.apply(o.id,l.points),f=t.get("from")')
    hook('function zN(){let e=Lu()', 'function zN(){PointExclusions.useVersion();let e=Lu()')
    hook('Vt=vt?h:Q,lt=', 'Vt=vt?PointExclusions.recordView(h):Q,lt=')
    start=js.index('function to(e,t)');end=js.index('function C1(',start)
    segment=js[start:end]
    if 'PointExclusions.apply' not in segment:
        if segment.count('points:n}')!=1:raise ValueError('Scoped series points marker missing')
        js=js[:start]+segment.replace('points:n}','points:PointExclusions.apply(e.dataset.id,n)}')+js[end:]
    hook('connectMissing:connectMissing=!1}){let l=a??r,', 'connectMissing:connectMissing=!1}){PointExclusions.useVersion();let pointSource=new URL(o,"http://offline.local").searchParams.get("id");r=PointExclusions.apply(pointSource,r);a=a?PointExclusions.apply(pointSource,a):a;let l=a??r,')
    hook('className:"panel auto-chart-card","data-column-key":e.key,children:[', 'className:"panel auto-chart-card","data-column-key":e.key,children:[(0,ue.jsx)(PointExclusions.LegacyTools,{url:o,title:e.label}),')
    start=js.index('function S$({');end=js.index('function ',start+15)
    segment=js[start:end]
    if 'PointExclusions.Tools' not in segment:
        marker='className:"panel chart-panel",children:['
        if segment.count(marker)!=1:raise ValueError('Daily chart toolbar marker missing')
        replacement=marker+'(0,B.jsx)(PointExclusions.Tools,{sourceId:"raw:"+t.id,keys:[d.id],allGroups:true,from:c??"",to:f??"",title:d.label}),'
        js=js[:start]+segment.replace(marker,replacement)+js[end:]
    marker=r'(0,xe.jsx)("textarea",{ref:ie,"aria-label":"\u8BA1\u7B97\u516C\u5F0F",value:j,rows:3,maxLength:2048,placeholder:"[\u4EA7\u54C1\u91CF] / [\u8FDB\u6599\u91CF]",onChange:Q=>{H(Q.target.value),Ke()}})]})'
    if 'FormulaSyntax.Assistance,{value:j' not in js:
        if js.count(marker)!=1:raise ValueError('Formula textarea marker missing')
        js=js.replace(marker,marker+',(0,xe.jsx)(FormulaSyntax.Assistance,{value:j,inputRef:ie,onChange:value=>{H(value),Ke()}})')

    # Connect manual exclusions in display series without changing statistics.
    hook('function UE(e,t,r,a,n){let i=WK(GK(e,t,r,a,n)),', 'function UE(e,t,r,a,n){let i=AnalysisPointMath.plotSeries(WK(GK(e,t,r,a,n)),e,t,a,n),')
    hook('value:jm([b],d,t)})),h=t.targets[d.id]', 'value:jm([b],d,t)}));m=PointExclusions.rawChartData(m,e,d,t);let h=t.targets[d.id]')

    # Excel values arrive through a user-authorized local popup, then use the
    # existing account-local import/validation and cross-unit calculation graph.
    hook('var B=oe(yt(),1),w$=[...DataAnalysis.pages,', 'var B=oe(yt(),1),w$=[...LiveData.pages,...ExcelSync.pages,...DataAnalysis.pages,')
    hook('analytics:DataAnalysis.normalize(t.analytics),settings:r', 'excelSync:ExcelSync.normalize(t.excelSync),analytics:DataAnalysis.normalize(t.analytics),settings:r')
    hook('else if(r.pathname==="/api/analytics")', 'else if(r.pathname==="/api/excel-sync"){a=await ExcelSync.request(e)}else if(r.pathname==="/api/analytics")')
    hook('AnalysisDrafts.reset(n.state.analytics?.drafts);', 'AnalysisDrafts.reset(n.state.analytics?.drafts);ExcelSync.reset();')
    hook('"timeseries","capability","plotting"].includes(c),zs=', '"timeseries","capability","plotting","excel-sync","live-data"].includes(c),zs=')
    hook('className:"page-description",children:["timeseries","capability","plotting"].includes(c)?', 'className:"page-description",children:c==="live-data"?"独立查看PI采样和计算指标，实时数据与日均汇总分别展示。":c==="excel-sync"?"由Python读取Excel结果，自动加入当前账号的工作台。清晰预览，按时间追加。": ["timeseries","capability","plotting"].includes(c)?')
    hook('jsx)("h1",{children:c==="timeseries"?', 'jsx)("h1",{children:c==="live-data"?"实时数据，跟上装置每一次变化。":c==="excel-sync"?"让Excel里的数据，自动加入工作台。":c==="timeseries"?')
    marker='["timeseries","capability","plotting"].includes(c)&&(0,B.jsx)(DataAnalysis.Page,'
    hook(marker,'c==="excel-sync"&&(0,B.jsx)(ExcelSync.Page,{settings:d}),'+marker)
    hook('Q=(0,It.useMemo)(()=>p3(),[]);async function ze', 'Q=(0,It.useMemo)(()=>p3(),[]);ExcelSync.useImports(detail=>{Qt(v=>v+1);t.refresh(!t.dataset&&t.view.unitId===detail.unitId?detail.datasetId:undefined).catch(()=>{});});async function ze')

    # Device-specific Excel profiles, PI provenance and calendar-month defaults.
    hook('var B=oe(yt(),1),w$=[...ExcelSync.pages,', 'var B=oe(yt(),1),w$=[...LiveData.pages,...ExcelSync.pages,')
    hook('else if(r.pathname==="/api/excel-sync")', 'else if(r.pathname==="/api/live-data"){a=await LiveData.request(e)}else if(r.pathname==="/api/excel-sync")')
    hook('PointExclusions.seed(t.state.analytics);Eu.profile=', 'PointExclusions.seed(t.state.analytics);LiveData.seed(t.state);Eu.profile=')
    hook('PointExclusions.seed(n.state.analytics);if(r.pathname', 'PointExclusions.seed(n.state.analytics);LiveData.seed(n.state);if(r.pathname')
    hook('"plotting","excel-sync"].includes(c),zs=', '"plotting","excel-sync","live-data"].includes(c),zs=')
    hook('jsx)("h1",{children:c==="excel-sync"?', 'jsx)("h1",{children:c==="live-data"?"实时数据，跟上装置每一次变化。":c==="excel-sync"?')
    hook('className:"page-description",children:c==="excel-sync"?', 'className:"page-description",children:c==="live-data"?"独立查看PI采样和计算指标，实时数据与日均汇总分别展示。":c==="excel-sync"?')
    hook('c==="excel-sync"&&(0,B.jsx)(ExcelSync.Page,', 'c==="live-data"&&(0,B.jsx)(LiveData.Page,{refreshKey:Sr}),c==="excel-sync"&&(0,B.jsx)(ExcelSync.Page,')
    hook('QG,{workspace:t,trends:c==="trends"}', 'QG,{workspace:LiveData.summary(t),trends:c==="trends"}')
    hook('function Rn(e){return e.count?zm(e.start,e.end):ni(br().slice(0,7))}', 'function Rn(e){return ViewDefaults.range()}')
    hook('v.current:G.view,H=G.datasets.find', 'v.current:{...G.view,...ViewDefaults.range()},H=G.datasets.find')
    hook('function Fi(he){he==="charts"', 'ViewDefaults.useOpeningRange(c,t.ready,t.updateView);function Fi(he){he==="charts"')
    hook('sourceId:"raw",...ni(v.current.month),group:""', 'sourceId:"raw",...ViewDefaults.range(),group:""')
    hook('{unitId:I,sourceId:"raw",group:""})},A=', '{unitId:I,sourceId:"raw",...ViewDefaults.range(),group:""})},A=')
    # The relationship view previously picked the full source overlap.
    hook('I(At&&i?_s(i):mt(vn<=ys?vn:Cr(ve))),j(At&&o?_s(o,!0):mt(vn<=ys?ys:Ta(ve)))', 'I(ViewDefaults.range().from),j(ViewDefaults.range().to)')
    hook('let L=_.comparison??Pd();o(L)', 'let L={...(_.comparison??Pd()),...ViewDefaults.range(),lines:(_.comparison??Pd()).lines.map(line=>({...line,from:"",to:""}))};o(L)')

    hook('else if(r.pathname==="/api/live-data")', 'else if(r.pathname==="/api/formula-health"){a=await FormulaHealth.request(e)}else if(r.pathname==="/api/live-data")')
    # A ready ledger can contain stale local formula values from an older engine.
    # Check reads before returning them; raw fields and formula definitions remain unchanged.
    hook('let r=new URL(e.url),a;if(r.pathname', 'let r=new URL(e.url),a;if(e.method==="GET"&&["/api/series","/api/live-data","/api/formula-health"].includes(r.pathname))FormulaHealth.ensure(t.revision);if(r.pathname')
    hook('CrossUnit.recalculate(staged);Object.assign(n.state,staged);', 'FormulaHealth.recalculate(staged);Object.assign(n.state,staged);')
    hook('$e&&c==="data"&&rt&&(0,B.jsx)(kC,', '$e&&c==="data"&&rt&&(0,B.jsx)(FormulaHealth.Panel,{unitId:lt.id,from:t.view.from,to:t.view.to,refreshKey:Sr,onChanged:()=>{t.refresh();Qt(v=>v+1)}}),$e&&c==="data"&&rt&&(0,B.jsx)(kC,')

    if js.count(confirm_old)!=1:raise ValueError('Formula check revision marker missing')
    js=js.replace(confirm_old,confirm_new)

    for old,new in light_hooks:
        if js.count(old)!=1:raise ValueError('Light live-page integration marker missing: '+old[:60])
        js=js.replace(old,new)

    for old,new in dashboard_hooks:
        if js.count(old)!=1:raise ValueError('Dashboard integration marker missing: '+old[:70])
        js=js.replace(old,new)

    for old,new in memory_hooks:
        if js.count(old)!=1:raise ValueError('Workspace memory integration marker missing: '+old[:75])
        js=js.replace(old,new)

    for old,new in navigation_hooks:
        if js.count(old)!=1:raise ValueError('Navigation range integration marker missing: '+old[:75])
        js=js.replace(old,new)

    if js.count(live_route)!=1:raise ValueError('Expected one awaited PI data route')

    for old,new in pca_hooks:
        if js.count(old)!=1:raise ValueError('PCA integration marker missing: '+old[:75])
        js=js.replace(old,new)

    js=surface.apply(js)
    # Capture the exact winning version before the ledger discards per-cell provenance.
    for old,new in [
      ('S=new Map;for(let I of x){let G=new Map;', 'S=new Map,decisions=[];for(let I of x){let G=new Map;'),
      ('G.point.values[H.key]=(F??T[0]).value}else G.point.values[H.key]=T[0].value', 'G.point.values[H.key]=(F??T[0]).value,a&&decisions.push([G.point,H.key,F??T[0],T.find(k=>!k.incoming)])}else{G.point.values[H.key]=T[0].value;if(a)decisions.push([G.point,H.key,T[0],T.find(k=>!k.incoming)])}'),
      ('u.push({dataset:z,points:Ho(b,C)})','u.push({dataset:z,points:Ho(b,C),decisions})'),
      ('for(let s of n.outputs)s.dataset.updatedAt=o','ImportBatches.capture(i,n,t.ids);for(let s of n.outputs)s.dataset.updatedAt=o')]:
        if new not in js:
            if js.count(old)!=1:raise ValueError('Missing batch hook '+old)
            js=js.replace(old,new)
    js=js.replace('["timeseries","capability","plotting"].includes(c)&&(0,B.jsx)(DataAnalysis.Page,','["batches","annual","timeseries","capability","plotting"].includes(c)&&(0,B.jsx)(DataAnalysis.Page,')
    js=js.replace('["timeseries","capability","plotting","excel-sync","live-data","dashboard","pca","oee"].includes(c),zs=', '["batches","annual","timeseries","capability","plotting","excel-sync","live-data","dashboard","pca","oee"].includes(c),zs=')
    if 'c==="annual"?' not in js:
        js=js.replace('jsx)("h1",{children:c==="','jsx)("h1",{children:c==="batches"?"导入批次":c==="annual"?"年度数据分析":c==="')
        js=js.replace('className:"page-description",children:c==="','className:"page-description",children:c==="batches"?"检查写入范围，按批次撤销导入。":c==="annual"?"按自然年查看分布、波动与同期表现。":c==="')
    html=html[:match.start(2)]+base64.b64encode(js.encode()).decode()+html[match.end(2):]
    css='<style id="data-analysis-style">\n'+((ROOT/'frontend/data-analysis.css').read_text()+'\n'+(ROOT/'frontend/surface.css').read_text()+'\n'+(ROOT/'frontend/form-controls.css').read_text()+'\n'+(ROOT/'frontend/pca.css').read_text()).rstrip()+'\n</style>'
    if 'id="data-analysis-style"' in html:html=re.sub(r'<style id="data-analysis-style">.*?</style>',lambda _:css,html,flags=re.S)
    else:html=html.replace('</head>',css+'\n</head>',1)
    return html

if __name__=='__main__':
    path=ROOT/'启动工程师工作台.html'
    path.write_text(render(path.read_text()))
