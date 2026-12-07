// The ten-minute clock follows a selected raw feed series in the destination group.
var FormulaFrequency=(()=>{
  const MINUTE=60000, INTERVAL=10*MINUTE, DEFAULT_VALIDITY=1440;
  const isTenMinute=formula=>formula?.frequency?.mode==='ten-minute';
  const isFeed=column=>column&&!column.formula&&column.source!=='lims'&&column.kind!=='limit';

  function configuration(value){
    if(value===undefined||value?.mode==='daily')return {};
    if(value?.mode!=='ten-minute'||typeof value.feedKey!=='string'||!/^c_\d{1,3}$/.test(value.feedKey))
      throw new Error('请选择用于计算时间的原始进料指标。');
    if(!Number.isFinite(value.limsValidMinutes)||value.limsValidMinutes<0)
      throw new Error('LIMS有效时长须为大于或等于0的分钟数。');
    return {frequency:{mode:'ten-minute',feedKey:value.feedKey,limsValidMinutes:value.limsValidMinutes}};
  }

  function configure(formula,value,dataset,group){
    const extra=configuration(value);
    if(!extra.frequency)return formula;
    if(!isFeed(dataset.columns.find(c=>c.key===extra.frequency.feedKey)))
      throw new Error('请选择当前装置的原始进料指标。');
    const {maxGapMinutes}=eg(formula);
    return {...formula,...extra,matching:IE({timeline:'production',targetGroup:group,maxGapMinutes})};
  }

  function points(formula,columns,rows){
    const {feedKey}=formula.frequency;
    if(!isFeed(columns.find(c=>c.key===feedKey)))return [];
    const group=eg(formula).targetGroup??'',lastByUnit=new Map();
    return rows.filter(p=>p.group===group&&Object.hasOwn(p.values,feedKey))
      .sort((a,b)=>a.time-b.time).filter(p=>{
        if(p.time-(lastByUnit.get(p.unit)??-Infinity)<INTERVAL)return false;
        lastByUnit.set(p.unit,p.time);
        return true;
      });
  }

  function history(rows,time){
    let lo=0,hi=rows.length;
    while(lo<hi){
      const mid=(lo+hi)>>>1;
      if(rows[mid].time<=time)lo=mid+1;
      else hi=mid;
    }
    return rows[lo-1];
  }

  function expired(sample,time,formula){
    return time-sample.time>formula.frequency.limsValidMinutes*MINUTE;
  }

  function editorValue(formula){
    return {mode:formula?.frequency?.mode??'daily',feedKey:formula?.frequency?.feedKey??'',
      limsValidMinutes:String(formula?.frequency?.limsValidMinutes??DEFAULT_VALIDITY)};
  }

  function Editor({value,onChange,columns,points,group,unit}){
    const R=Se(),h=R.createElement;
    const feeds=R.useMemo(()=>{
      const keys=new Set();
      for(const point of points)if(point.unit===unit&&point.group===group)
        for(const key of Object.keys(point.values))keys.add(key);
      return columns.filter(c=>isFeed(c)&&keys.has(c.key));
    },[columns,points,group,unit]);
    const field=(label,control)=>h('label',{className:'form-label'},label,control);
    const select=(label,key,options)=>field(label,h('select',{'aria-label':label,value:value[key],
      onChange:e=>onChange({...value,[key]:e.target.value})},
      ...options.map(([id,name])=>h('option',{key:id,value:id},name))));
    return h('div',null,h('div',{className:'mapping-grid'},
      select('公式计算频率','mode',[['daily','按日计算'],['ten-minute','跟随进料原始时间点（每10分钟）']]),
      value.mode==='ten-minute'&&select('进料时间基准','feedKey',[['','请选择原始进料指标'],
        ...feeds.map(c=>[c.key,c.label]),
        ...value.feedKey&&!feeds.some(c=>c.key===value.feedKey)?[[value.feedKey,'当前分组没有该进料指标']]:[]]),
      value.mode==='ten-minute'&&field('LIMS有效时长（分钟）',h('input',{'aria-label':'LIMS有效时长（分钟）',
        type:'number',min:0,step:'any',value:value.limsValidMinutes,
        onChange:e=>onChange({...value,limsValidMinutes:e.target.value})}))),
      value.mode==='ten-minute'&&h('p',{className:'note-line'},
        '从当前分组的首个进料时间点开始，之后取相隔至少10分钟的下一个原始点。LIMS从取样时刻起沿用，首次取样前、最近样本缺值或超过有效时长时留空。'));
  }

  function request(value){
    if(value.mode==='daily')return {mode:'daily'};
    return {...value,limsValidMinutes:value.limsValidMinutes.trim()===''?null:Number(value.limsValidMinutes)};
  }

  function ready(value){
    const minutes=request(value).limsValidMinutes;
    return value.mode==='daily'||(!!value.feedKey&&Number.isFinite(minutes)&&minutes>=0);
  }

  return {isTenMinute,configuration,configure,points,history,expired,editorValue,Editor,request,ready};
})();
