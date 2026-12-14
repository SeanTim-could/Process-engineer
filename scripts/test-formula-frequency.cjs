const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {expect}=require('playwright/test');
const {fixture}=require('./workbench-browser-fixture.cjs');
const {chooseFormOption,formOptionValue}=require('./choose-form-option.cjs');

(async()=>{
  const htmlPath=process.env.WORKBENCH_FORMULA_HTML_PATH;
  const {browser,page,api,nav,site,errors}=await fixture(htmlPath?{htmlPath}:{entry:process.env.WORKBENCH_FORMULA_ENTRY??'workbench.html'});
  try{
    await page.clock.setFixedTime(new Date('2026-10-28T12:00:00+08:00'));
    await page.goto(site);
    await page.locator('.grouped-nav').waitFor();
    const backup=await api('/api/offline/backup');
    const unit=backup.state.settings.units[0].id, id='ds_unit_'+unit;
    const start=Date.parse('2026-10-28T08:02:17+08:00'), minute=60000;
    const column=(key,label,source='production')=>({key,index:Number(key.slice(2)),label,header:label,source,
      unit:'kg/h',module:'other',kind:'rate',aggregation:'auto',recognized:true,enabled:true,scale:1,limit:null,showTotal:true});
    const row=(offset,group,values,owner=unit)=>({unit:owner,time:start+offset*minute,group,values});
    const feed=[0,4,10,21,31,42,52,62,72,82].map(offset=>row(offset,'进料组',{c_1:100}));
    const lims=[[9,2],[30,4],[52,null],[62,0]].map(([offset,value])=>row(offset,'取样口',{c_2:value}));
    const ledger=(datasetId,owner,columns,points)=>({dataset:{id:datasetId,name:owner,filename:'synthetic.xlsx',sheet:'数据',
      columns,count:points.length,expectedCount:points.length,unitIds:[owner],groups:[...new Set(points.map(p=>p.group))],
      start:Math.min(...points.map(p=>p.time)),end:Math.max(...points.map(p=>p.time)),createdAt:'2026-10-28T00:00:00Z',
      status:'ready',role:'ledger'},points});
    backup.state.settings.units.push({...backup.state.settings.units[0],id:'lab',name:'检验装置'});
    backup.state.datasets={
      [id]:ledger(id,unit,[column('c_1','进料'),column('c_2','结果','lims'),column('c_3','其他进料')],
        [...feed,...lims,row(0,'别的取样口',{c_2:999}),row(11,'进料组',{c_3:999}),row(12,'其他生产组',{c_1:999})]),
      ds_unit_lab:ledger('ds_unit_lab','lab',[column('c_2','远端结果','lims')],
        lims.map(p=>({...p,unit:'lab'})))
    };
    backup.state.view={...backup.state.view,unitId:unit,sourceId:id,group:'进料组',from:'2026-10-28',to:'2026-10-28'};
    await api('/api/offline/restore','POST',backup);

    const frequency={mode:'sampled',feedKey:'c_1',limsValidMinutes:12};
    async function preview(overrides={}){
      const {dataset}=await api('/api/series?id='+id);
      const request={id,action:'preview',label:'进料计算',expression:'[进料]+[LIMS｜取样口｜结果]',unit:'kg/h',
        unitId:unit,group:'进料组',percentageMode:'ratio',matching:{timeline:'lims',maxGapMinutes:0,coverage:'overlap'},
        expectedUpdatedAt:dataset.updatedAt??dataset.createdAt,frequency,...overrides};
      return {request,result:await api('/api/calculations','POST',request)};
    }
    const selectedOffsets=[0,4,10,21,31,42,52,62,72,82];
    const values=[null,null,102,102,104,104,null,100,100,null];
    function verify(rows,key){
      assert.deepEqual(rows.map(p=>p.time),selectedOffsets.map(offset=>start+offset*minute));
      assert.deepEqual(rows.map(p=>p.values[key]),values);
      for(const p of rows){
        for(const match of Object.values(p.calculationMatches?.[key]??{}))assert(match.time<=p.time);
      }
    }

    const local=await preview();
    verify(local.result.points,local.result.column.key);
    assert.deepEqual(local.result.summary,{valid:6,missing:4,errors:0,total:10});
    const save=async({request,result})=>(await api('/api/calculations','POST',{
      ...request,action:'save',referenceRevision:result.referenceRevision
    })).column;
    const saved=await save(local);
    assert.deepEqual(saved.formula.frequency,frequency);

    const catalog=await api('/api/calculations?id='+id);
    const remoteRef=catalog.references.find(r=>r.datasetId==='ds_unit_lab');
    const remote=await preview({label:'远端进料计算',expression:'[进料]+['+remoteRef.name+']'});
    verify(remote.result.points,remote.result.column.key);
    const remoteSaved=await save(remote);

    const legacy=await save(await preview({label:'旧版日计算',expression:'[进料]',frequency:undefined,
      matching:{timeline:'production',maxGapMinutes:0}}));
    const analysis=await api('/api/analytics?id='+id);
    const metric=(key,rows=analysis.points)=>rows.filter(p=>Object.hasOwn(p.values,key));
    assert.equal(metric(legacy.key).length,2,'Legacy displays include the separately populated production group');
    assert.equal(metric(saved.key).length,10,'Analysis keeps every actual sampling timestamp');
    assert.deepEqual(metric(saved.key).map(p=>p.time),selectedOffsets.map(offset=>start+offset*minute));

    const expired=await preview({key:saved.key,frequency:{...frequency,limsValidMinutes:11}});
    assert.equal(expired.result.points[3].values[saved.key],null);
    assert.equal(expired.result.points[5].values[saved.key],null);
    assert.equal(expired.result.points[4].values[saved.key],104);

    const roundTrip=await api('/api/offline/backup');
    roundTrip.state.datasets[id].dataset.columns.find(c=>c.key===saved.key).formula.frequency.mode='ten-minute';
    await api('/api/offline/restore','POST',roundTrip);
    const restored=await api('/api/offline/backup');
    const ledgerAfter=restored.state.datasets[id];
    assert.deepEqual(ledgerAfter.dataset.columns.find(c=>c.key===saved.key).formula.frequency,{...frequency,mode:'ten-minute'});
    for(const key of [saved.key,remoteSaved.key])verify(metric(key,ledgerAfter.points),key);

    await page.reload();
    await nav('数据中心');
    await page.getByRole('button',{name:'编辑公式进料计算',exact:true}).click();
    const frequencyInput=page.getByLabel('公式计算频率',{exact:true});
    assert.equal(await formOptionValue(frequencyInput),'sampled');
    assert.equal(await formOptionValue(page.getByLabel('采样时间基准',{exact:true})),'c_1');
    assert.equal(await page.getByLabel('LIMS有效时长（分钟）',{exact:true}).inputValue(),'12');
    await chooseFormOption(frequencyInput,'daily');
    assert.equal(await page.getByLabel('LIMS有效时长（分钟）',{exact:true}).count(),0);
    await chooseFormOption(frequencyInput,'sampled');
    await page.getByLabel('LIMS有效时长（分钟）',{exact:true}).fill('0');
    await page.getByRole('button',{name:'预览计算',exact:true}).click();
    await page.getByRole('button',{name:'保存并生成计算列',exact:true}).click();
    await page.getByRole('dialog',{name:'编辑计算公式',exact:true}).waitFor({state:'hidden'});
    const updated=(await api('/api/offline/backup')).state.datasets[id];
    assert.equal(updated.dataset.columns.find(c=>c.key===saved.key).formula.frequency.limsValidMinutes,0);
    assert.deepEqual(metric(saved.key,updated.points).map(p=>p.values[saved.key]),
      [null,null,null,null,null,null,null,100,null,null]);
    const imported=await api('/api/series','POST',{action:'start',name:'追加检验',filename:'synthetic-update.xlsx',
      sheet:'数据',columns:[column('c_2','远端结果','lims')],count:1});
    const importId=imported.dataset.id;
    await api('/api/series','POST',{action:'points',id:importId,points:[row(80,'取样口',{c_2:9},'lab')]});
    const {review}=await api('/api/series','POST',{action:'review',ids:[importId]});
    await api('/api/series','POST',{action:'commit',ids:[importId],token:review.token,policy:'new'});
    const recalculated=(await api('/api/offline/backup')).state.datasets[id];
    assert.deepEqual(metric(remoteSaved.key,recalculated.points).map(p=>p.values[remoteSaved.key]),
      [...values.slice(0,-1),109]);
    const intervalRequest={calculationMode:'interval',from:'2026-10-28',to:'2026-10-28'};
    const combined=await preview({...intervalRequest,label:'累计与采样点'});
    assert.equal(combined.result.interval.daily.sampled,true);
    assert.deepEqual(combined.result.interval.daily.points.map(p=>p.time),selectedOffsets.map(offset=>start+offset*minute));
    assert.deepEqual(combined.result.interval.daily.points.map(p=>p.value),values);
    const combinedColumn=await save(combined);
    const combinedAnalysis=await api('/api/analytics?id='+id);
    assert.deepEqual(metric(combinedColumn.key,combinedAnalysis.points).map(p=>p.values[combinedColumn.key]),values);
    const {board}=await api('/api/dashboard');
    await api('/api/dashboard','POST',{action:'add',expectedRevision:board.revision,card:{kind:'chart',unitId:unit,
      rangeMode:'fixed',config:{type:'line',sourceId:id,keys:[combinedColumn.key],group:'进料组',
      from:'2026-10-28T00:00',to:'2026-10-28T23:59',title:'累计与采样点'}}});
    const frame=Object.values((await api('/api/dashboard?render=1')).frames).find(f=>f.column?.key===combinedColumn.key);
    assert.deepEqual(frame.daily.points.map(p=>p.value),values);
    await page.reload();
    await nav('Dashboard');
    const chart=page.locator('.dashboard-card').filter({hasText:'累计与采样点'});
    const plotted=chart.locator('[data-daily-mean-point]');
    await plotted.first().waitFor();
    const span=await plotted.evaluateAll(nodes=>{
      const axis=nodes[0].ownerSVGElement.querySelector('[data-live-interaction]');
      return (Number(nodes.at(-1).getAttribute('cx'))-Number(nodes[0].getAttribute('cx')))/Number(axis.getAttribute('width'));
    });
    assert(span>0.7,'The sampled curve should fill most of its actual time axis');
    const ratio={...intervalRequest,label:'累计比例',expression:'[进料]/[进料]',unit:'%'};
    const dailyRatio=await preview({...ratio,frequency:{mode:'daily'}});
    const sampledRatio=await preview(ratio);
    assert.equal(dailyRatio.result.interval.value,100);
    assert.equal(sampledRatio.result.interval.value,dailyRatio.result.interval.value);
    assert.equal(dailyRatio.result.interval.daily.points.length,1);
    assert.equal(sampledRatio.result.interval.daily.points.length,10);

    await page.reload();
    await nav('数据中心');
    await page.getByRole('button',{name:'编辑公式累计与采样点',exact:true}).click();
    assert.equal(await formOptionValue(page.getByLabel('公式计算口径',{exact:true})),'interval');
    assert.equal(await formOptionValue(page.getByLabel('公式计算频率',{exact:true})),'sampled');
    await page.getByRole('button',{name:'预览计算',exact:true}).click();
    await page.getByRole('img',{name:'采样点结果均值',exact:true}).waitFor();
    await page.getByRole('button',{name:'保存并生成计算列',exact:true}).click();
    await page.getByRole('dialog',{name:'编辑计算公式',exact:true}).waitFor({state:'hidden'});
    assert.equal((await api('/api/offline/backup')).state.datasets[id].dataset.columns.find(c=>c.key===combinedColumn.key).formula.frequency.mode,'sampled');
    // The Overview selector controls the curve and export for a sampled interval formula.
    const chartData=await api('/api/offline/backup');
    const chartEntry=chartData.state.datasets[id];
    const extraTime=Date.parse('2026-10-30T08:00:00+08:00');
    chartEntry.dataset.columns.push(column('c_50','分子流量'),column('c_51','分母流量'));
    Object.assign(chartEntry.points.find(p=>p.time===start&&p.group==='进料组').values,{c_50:4,c_51:10});
    Object.assign(chartEntry.points.find(p=>p.time===start+4*minute&&p.group==='进料组').values,{c_50:18,c_51:20});
    chartEntry.points.push({unit,group:'进料组',time:extraTime,values:{c_1:100}},
      {unit,group:'取样口',time:extraTime,values:{c_2:20}},
      row(19,'进料组',{c_50:38}),row(90,'取样口',{c_2:1000}),
      {unit,group:'进料组',time:extraTime+minute,values:{c_50:4,c_51:0}});
    Object.assign(chartEntry.dataset,{end:extraTime+minute,count:chartEntry.points.length,expectedCount:chartEntry.points.length});
    await api('/api/offline/restore','POST',chartData);
    const ratioRequest={expression:'[分子流量]/[分母流量]',unit:'%',frequency:{...frequency,feedKey:'c_51'}};
    const sampledYield=await save(await preview({...intervalRequest,...ratioRequest,label:'采样与日均收率'}));
    const legacyYield=await save(await preview({...intervalRequest,...ratioRequest,label:'旧版日均收率',frequency:{mode:'daily'}}));
    const pointYield=await save(await preview({...ratioRequest,label:'逐点收率'}));
    const dailyExport=column=>page.evaluate(async query=>{
      const response=await fetch('/api/series/export?'+new URLSearchParams(query));
      if(!response.ok)throw new Error(await response.text());
      return response.text();
    },{scope:'production',id,unit,from:'2026-10-01',to:'2026-10-31',group:'进料组',period:'day',format:'svg',column:column.key});
    await page.reload();
    await nav('运行总览');
    await page.getByRole('button',{name:'范围月份',exact:true}).click();
    await page.getByRole('textbox',{name:'范围月份直接输入',exact:true}).fill('2026-10');
    await page.getByRole('dialog',{name:'范围月份日历',exact:true}).getByRole('button',{name:'确定',exact:true}).click();
    await chooseFormOption(page.getByLabel('共享趋势指标',{exact:true}),combinedColumn.key);
    const overview=page.locator('.interval-formula-card[data-column-key="'+combinedColumn.key+'"]');
    const displayed=()=>overview.locator('[data-daily-mean-value]').evaluateAll(nodes=>nodes.map(n=>Number(n.getAttribute('data-daily-mean-value'))));
    const choosePeriod=label=>page.getByRole('button',{name:label,exact:true}).click();
    await choosePeriod('原始时间点');
    const sampleValues=[...values.filter(Number.isFinite),120];
    await expect.poll(displayed).toEqual(sampleValues);
    await choosePeriod('按日');
    await expect.poll(displayed).toEqual([102,120]);
    const dailyPath=await overview.locator('[data-live-series]').getAttribute('d');
    assert.equal(dailyPath.match(/M/g).length,2,'The day without results breaks the trend');
    await choosePeriod('按月');
    const monthMean=sampleValues.reduce((sum,value)=>sum+value,0)/sampleValues.length;
    await expect.poll(async()=>(await displayed()).length).toBe(1);
    assert(Math.abs((await displayed())[0]-monthMean)<1e-10);
    await expect(overview.locator('[data-axis-tick="x"]')).toHaveText('2026-10');
    const download=page.waitForEvent('download');
    await overview.getByRole('button',{name:'导出累计与采样点SVG',exact:true}).click();
    const svg=await fs.readFile(await (await download).path(),'utf8');
    assert.match(svg,/每月均值/);
    assert.equal((svg.match(/data-daily-mean-value=/g)??[]).length,1);
    await choosePeriod('原始时间点');
    await expect.poll(displayed).toEqual(sampleValues);

    const yieldCard=column=>page.locator('[data-column-key="'+column.key+'"].auto-chart-card');
    const yieldPoints=column=>yieldCard(column).locator('[data-daily-mean-value]').evaluateAll(nodes=>nodes.map(n=>Number(n.getAttribute('data-daily-mean-value'))));
    await chooseFormOption(page.getByLabel('共享趋势指标',{exact:true}),sampledYield.key);
    await expect.poll(()=>yieldPoints(sampledYield)).toEqual([40,90]);
    await choosePeriod('按月');
    await expect.poll(()=>yieldPoints(sampledYield)).toEqual([65]);
    await choosePeriod('按日');
    // The numerator is sampled on its own clock. (4 + 18 + 38) / 3 divided by (10 + 20) / 2.
    const expectedDaily=100*20/15;
    for(const column of [sampledYield,legacyYield]){
      await chooseFormOption(page.getByLabel('共享趋势指标',{exact:true}),column.key);
      await expect.poll(async()=>(await yieldPoints(column)).length).toBe(1);
      assert(Math.abs((await yieldPoints(column))[0]-expectedDaily)<1e-10);
      const exported=await dailyExport(column);
      assert.match(exported,/按日均值计算/);
      assert(Math.abs(Number(exported.match(/data-daily-mean-value="([^"]+)"/)?.[1])-expectedDaily)<1e-10);
    }
    await chooseFormOption(page.getByLabel('共享趋势指标',{exact:true}),pointYield.key);
    await expect(yieldCard(pointYield).locator('.recharts-line-dot')).toBeVisible();
    await expect(yieldCard(pointYield).getByText('2026-10-28',{exact:true})).toBeVisible();
    const pointSvg=await dailyExport(pointYield);
    assert.match(pointSvg,/>2026-10-28<\/text>/);
    assert.match(pointSvg,/>133\.333<\/text>/);
    assert.deepEqual(errors,[]);
    console.log('Formula frequency: original timestamps, historical LIMS and expiry, daily input means, monthly results, and chart exports passed.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
