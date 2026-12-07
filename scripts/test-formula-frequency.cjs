const assert=require('node:assert/strict');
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

    const frequency={mode:'ten-minute',feedKey:'c_1',limsValidMinutes:12};
    async function preview(overrides={}){
      const {dataset}=await api('/api/series?id='+id);
      const request={id,action:'preview',label:'进料计算',expression:'[进料]+[LIMS｜取样口｜结果]',unit:'kg/h',
        unitId:unit,group:'进料组',percentageMode:'ratio',matching:{timeline:'lims',maxGapMinutes:0,coverage:'overlap'},
        expectedUpdatedAt:dataset.updatedAt??dataset.createdAt,frequency,...overrides};
      return {request,result:await api('/api/calculations','POST',request)};
    }
    const selectedOffsets=[0,10,21,31,42,52,62,72,82];
    const values=[null,102,102,104,104,null,100,100,null];
    function verify(rows,key){
      assert.deepEqual(rows.map(p=>p.time),selectedOffsets.map(offset=>start+offset*minute));
      assert.deepEqual(rows.map(p=>p.values[key]),values);
      for(const p of rows){
        for(const match of Object.values(p.calculationMatches?.[key]??{}))assert(match.time<=p.time);
      }
    }

    const local=await preview();
    verify(local.result.points,local.result.column.key);
    assert.deepEqual(local.result.summary,{valid:6,missing:3,errors:0,total:9});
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
    assert.equal(metric(saved.key).length,9,'Ten-minute analysis keeps actual timestamps');
    assert.deepEqual(metric(saved.key).map(p=>p.time),selectedOffsets.map(offset=>start+offset*minute));

    const expired=await preview({key:saved.key,frequency:{...frequency,limsValidMinutes:11}});
    assert.equal(expired.result.points[2].values[saved.key],null);
    assert.equal(expired.result.points[4].values[saved.key],null);
    assert.equal(expired.result.points[3].values[saved.key],104);

    const roundTrip=await api('/api/offline/backup');
    await api('/api/offline/restore','POST',roundTrip);
    const restored=await api('/api/offline/backup');
    const ledgerAfter=restored.state.datasets[id];
    assert.deepEqual(ledgerAfter.dataset.columns.find(c=>c.key===saved.key).formula.frequency,frequency);
    for(const key of [saved.key,remoteSaved.key])verify(metric(key,ledgerAfter.points),key);

    await page.reload();
    await nav('数据中心');
    await page.getByRole('button',{name:'编辑公式进料计算',exact:true}).click();
    const frequencyInput=page.getByLabel('公式计算频率',{exact:true});
    assert.equal(await formOptionValue(frequencyInput),'ten-minute');
    assert.equal(await formOptionValue(page.getByLabel('进料时间基准',{exact:true})),'c_1');
    assert.equal(await page.getByLabel('LIMS有效时长（分钟）',{exact:true}).inputValue(),'12');
    await chooseFormOption(frequencyInput,'daily');
    assert.equal(await page.getByLabel('LIMS有效时长（分钟）',{exact:true}).count(),0);
    await chooseFormOption(frequencyInput,'ten-minute');
    await page.getByLabel('LIMS有效时长（分钟）',{exact:true}).fill('0');
    await page.getByRole('button',{name:'预览计算',exact:true}).click();
    await page.getByRole('button',{name:'保存并生成计算列',exact:true}).click();
    await page.getByRole('dialog',{name:'编辑计算公式',exact:true}).waitFor({state:'hidden'});
    const updated=(await api('/api/offline/backup')).state.datasets[id];
    assert.equal(updated.dataset.columns.find(c=>c.key===saved.key).formula.frequency.limsValidMinutes,0);
    assert.deepEqual(metric(saved.key,updated.points).map(p=>p.values[saved.key]),
      [null,null,null,null,null,null,100,null,null]);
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
    const combined=await preview({...intervalRequest,label:'累计与十分钟'});
    assert.equal(combined.result.interval.daily.tenMinute,true);
    assert.deepEqual(combined.result.interval.daily.points.map(p=>p.time),selectedOffsets.map(offset=>start+offset*minute));
    assert.deepEqual(combined.result.interval.daily.points.map(p=>p.value),values);
    const combinedColumn=await save(combined);
    const combinedAnalysis=await api('/api/analytics?id='+id);
    assert.deepEqual(metric(combinedColumn.key,combinedAnalysis.points).map(p=>p.values[combinedColumn.key]),values);
    const {board}=await api('/api/dashboard');
    await api('/api/dashboard','POST',{action:'add',expectedRevision:board.revision,card:{kind:'chart',unitId:unit,
      rangeMode:'fixed',config:{type:'line',sourceId:id,keys:[combinedColumn.key],group:'进料组',
      from:'2026-10-28T00:00',to:'2026-10-28T23:59',title:'累计与十分钟'}}});
    const frame=Object.values((await api('/api/dashboard?render=1')).frames).find(f=>f.column?.key===combinedColumn.key);
    assert.deepEqual(frame.daily.points.map(p=>p.value),values);
    const ratio={...intervalRequest,label:'累计比例',expression:'[进料]/[进料]',unit:'%'};
    const dailyRatio=await preview({...ratio,frequency:{mode:'daily'}});
    const tenMinuteRatio=await preview(ratio);
    assert.equal(dailyRatio.result.interval.value,100);
    assert.equal(tenMinuteRatio.result.interval.value,dailyRatio.result.interval.value);
    assert.equal(dailyRatio.result.interval.daily.points.length,1);
    assert.equal(tenMinuteRatio.result.interval.daily.points.length,9);

    await page.reload();
    await nav('数据中心');
    await page.getByRole('button',{name:'编辑公式累计与十分钟',exact:true}).click();
    assert.equal(await formOptionValue(page.getByLabel('公式计算口径',{exact:true})),'interval');
    assert.equal(await formOptionValue(page.getByLabel('公式计算频率',{exact:true})),'ten-minute');
    await page.getByRole('button',{name:'预览计算',exact:true}).click();
    await page.getByRole('img',{name:'十分钟计算结果均值',exact:true}).waitFor();
    await page.getByRole('button',{name:'保存并生成计算列',exact:true}).click();
    await page.getByRole('dialog',{name:'编辑计算公式',exact:true}).waitFor({state:'hidden'});
    assert.equal((await api('/api/offline/backup')).state.datasets[id].dataset.columns.find(c=>c.key===combinedColumn.key).formula.frequency.mode,'ten-minute');
    assert.deepEqual(errors,[]);
    console.log('Formula frequency: feed timestamps, historical LIMS, validity boundaries, zero/null, daily compatibility, backup, editor and import recalculation passed.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
