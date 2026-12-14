'use strict';
(() => {
const $=id=>document.getElementById(id);
const data=window.CANTAX_ATLAS_DATA, {nodes,clusters,polymorphicTerms}=data.galaxy;
const bySection=new Map(nodes.map(n=>[n.s,n])), index=window.CANTAX_INDEX;
const {compute,changes,defaults}=CanTax;
const paths={
  Structure:'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  Litigation:'M12 3v17M7 21h10M3 6h18M5 6l-4 9q4 4 8 0L5 6m14 0-4 9q4 4 8 0l-4-9M1 15h8m6 0h8',
  Complexity:'M10 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M2 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0m16 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 15l6-8m2 0 6 8M6 17h12M12 7v5',
  Verification:'M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5L12 2ZM8 12l3 3 5-6',
  Signal:'M2 12h5l3-9 4 18 3-9h5',
  search:'M17 17l5 5M19 10.8a8.2 8.2 0 1 1-16.4 0 8.2 8.2 0 1 1 16.4 0',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.25q-2 1.2-2 2.7M12 17v.1',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  close:'M6 6l12 12M6 18 18 6',down:'M5 9l7 7 7-7',
  play:'M6 3.5 20 12 6 20.5Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
  family:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21q0-6 8-6t8 6',
  province:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  year:'M4 5h16v16H4ZM8 3v4m8-4v4M4 10h16',
  sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
};
const icon=k=>`<svg class="ico icon-${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const amount=new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD'});
const dollars=n=>'$'+n.toLocaleString('en-CA');
const cents=n=>amount.format(n/100);
const pct=b=>b/100+'%';
const proofs=['Unmodelled','Lean v1','L1_structural','G1–G6 proved'];
const names={2:'Taxable income',3:'Net income',4:'Income by source',5:'Employment income',9:'Business income',12:'Property income',
  38:'Taxable capital gains',60:'Deductions',111:'Losses deductible',117:'Federal tax before credits','117.1':'CPI indexation',
  118:'Basic personal credit','122.7':'Canada workers benefit','122.71':'Provincial CWB rules','122.61':'Canada child benefit',
  146:'RRSP contributions','180.2':'OAS recovery tax',245:'General anti-avoidance rule',248:'Definitions',257:'Non-negative floor'};
const title=n=>names[n.s]||n.tEn||clusters[n.c].name;
const terms=[];
for(const n of nodes){
  n.terms=n.defs.concat((index[n.s]?.terms||[]).map(([t,at,sc,sv])=>({t,at,sc,sv})));
  n.terms.forEach(d=>terms.push({...d,sec:n.s}));
}
for(const {defs} of polymorphicTerms)for(const d of defs)
  if(!terms.some(x=>x.at===d.at&&x.t===d.t))terms.push(d);
const loss=bySection.get('111');
if(!loss.subs.some(x=>x.p==='111(8)'))loss.subs.unshift({p:'111(8)',t:'Non-capital loss',f:1});
let o={...defaults},result=compute(o),delta={},selected=null,child=null,scoped=null,playing=false,frame;
function tooltip(n,sub,lens){
  const value={Structure:n.clauseCnt+' clauses',Complexity:n.complexity+' complexity',Litigation:n.tcc.toLocaleString()+' cases',
    Signal:n.s in result.values?cents(result.values[n.s]):'s.'+n.s,Verification:proofs[n.lean]}[lens];
  return `s.${esc(sub?.p||n.s)} · ${esc(sub?.t||title(n))}<small>${esc(sub?.sc||value)}</small>`;
}
const map=createMap({galaxy:data.galaxy,select,tooltip,format:cents});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const lenses={Structure:'Clauses per section',Litigation:'Tax Court case mentions',Complexity:'Formulas, modifiers and definitions',
  Verification:'Lean proofs, model disagreements and XML defects',Signal:'Income, tax and benefit pathways'};
$('lenses').innerHTML=Object.keys(lenses).map(k=>`<button aria-pressed="${k==='Structure'}" title="${lenses[k]}">${icon(k)}${k}</button>`).join('');
$('lenses').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  for(const a of $('lenses').children)a.setAttribute('aria-pressed',a===b);
  map.lens(b.textContent);
};
$('plus').onclick=()=>map.step(true);$('minus').onclick=()=>map.step(false);
$('fit').onclick=$('brand').onclick=()=>{close();map.reset()};
const provinces={ON:'Ontario',AB:'Alberta',QC:'Quebec',NU:'Nunavut'};
const years=[2024,2025,2026];
const scenarios=[
  ['ON / AB crossover',{wage:10500},'122.7'],
  ['Provincial spread',{},'122.7'],
  ['Equal-wage claimants',{wage:15000,couple:true,tie:true},'122.7'],
  ['Student exclusion',{student:true},'122.7'],
  ['Bill C-4 rate cut',{year:2024},'117']
];
function dock(){
  for(const [id,v] of Object.entries({year:o.year,province:o.province,family:o.couple?'Couple':'Single'})){
    const label=icon(id)+v+icon('down');
    if($(id).textContent!==String(v))$(id).innerHTML=label;
  }
  $('family').classList.toggle('modified',o.tie||o.student||o.dependant||o.disability||o.rrsp>0);
  $('wages').value=o.wage;$('wages').style.setProperty('--progress',o.wage/750+'%');
  $('amount').textContent=dollars(o.wage);
  if(!$('total'))$('cwb').innerHTML=icon('Signal')+'CWB <b id="total"></b>';
  $('total').textContent=cents(result.total);
}
function update(patch){
  o={...o,...patch};
  const next=compute(o);delta=changes(result,next);result=next;
  dock();map.update(result,delta);
  if(selected)refresh();
}
function stop(){
  cancelAnimationFrame(frame);playing=false;$('play').innerHTML=icon('play');
  $('play').title='Play wage sweep';$('play').setAttribute('aria-label',$('play').title);
}
$('play').onclick=()=>{
  if(playing)return stop();
  playing=true;$('play').innerHTML=icon('pause');$('play').title='Pause wage sweep';$('play').setAttribute('aria-label',$('play').title);
  const start=performance.now(),from=o.wage===75000?0:o.wage;
  let last=0;
  function sweep(t){
    if(t-last>95){
      const wage=Math.min(75000,from+Math.round((t-start)/30)*100);
      if(wage!==o.wage)update({wage});
      last=t;if(wage>=75000)return stop();
    }
    frame=requestAnimationFrame(sweep);
  }
  frame=requestAnimationFrame(sweep);
};
$('wages').oninput=e=>{stop();update({wage:+e.target.value})};
$('cwb').onclick=()=>select(bySection.get('122.7'));
const menu=$('menu');
function hideMenu(){
  menu.hidden=true;document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false'));
}
let menuKey;
function showMenu(key){
  stop();hideMenu();menuKey=key;
  const button=$(key);
  button.setAttribute('aria-expanded','true');menu.hidden=false;
  menu.style.left=Math.min(button.offsetLeft-8,Math.max(0,$('dock').clientWidth-menu.offsetWidth))+'px';
  const item=(id,text,on=false,hint='')=>`<button class="item" data-id="${id}" aria-pressed="${on}">${text}<small>${on?'✓ ':''}${hint}</small></button>`;
  const rule=(id,text)=>item(id,text,o[id]);
  menu.innerHTML={
    year:'<h3>Tax year · Bill C-4</h3>'+years.map(y=>item(y,y,o.year===y,pct(data.params117.federal_brackets[y].lowest_rate_bps))).join('')+
      (o.province!=='ON'?'<small>Other years use Ontario’s federal schedule.</small>':''),
    province:'<h3>Province · s.122.71</h3>'+Object.entries(provinces).map(([k,v])=>item(k,v,o.province===k,k)).join('')+
      (o.year!==2025?'<small>Choosing AB, QC or NU sets the year to 2025.</small>':''),
    family:'<h3>Household</h3>'+item('single','Single',!o.couple)+item('couple','Couple',o.couple,'Spouse $15k')+
      '<hr>'+rule('disability','+ Disability')+(o.couple&&o.disability?rule('both','Both qualify'):'')+
      rule('student','Full-time student >13w')+rule('dependant','+ Dependant')+'<hr>'+
      (!o.tie?item('rrsp','RRSP deduction',!!o.rrsp,'$15,000'):'')+
      item('tie','Equal wages + $15k RRSP',o.tie)+
      (o.tie?item('swap','Swap claimant',o.swap,o.swap?'B claims':'A claims')+
        '<small>A earns $30k in property income. B earns $15k and deducts $15k. Move wages to vary A’s earnings.</small>':''),
    scenarios:'<h3>Scenarios</h3>'+scenarios.map(([name,p],i)=>item(i,name,false,dollars(p.wage??35000))).join('')
  }[key];
}
document.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>!menu.hidden&&menuKey===b.id?hideMenu():showMenu(b.id));
document.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-menu], #menu'))hideMenu()});
menu.onclick=e=>{
  const id=e.target.closest('button')?.dataset.id;if(!id)return;
  if(menuKey==='family'){
    if(id==='single'||id==='couple')update({couple:id==='couple',tie:false,swap:false,both:false});
    else if(id==='tie'){
      update(o.tie?{tie:false,swap:false}:{...defaults,couple:true,tie:true,wage:15000});
    }else if(id==='rrsp')update({rrsp:o.rrsp?0:15000});
    else update({[id]:!o[id],...(id==='disability'?{both:false}:{})});
    showMenu('family');return;
  }
  if(menuKey==='year')update({year:+id,province:+id===2025?o.province:'ON'});
  if(menuKey==='province')update({province:id,year:id==='ON'?o.year:2025});
  if(menuKey==='scenarios'){
    const [,patch,s]=scenarios[id];update({...defaults,...patch});select(bySection.get(s));
  }
  hideMenu();
};
dock();map.init(result);

const row=(k,v)=>`<div class="row"><span>${esc(k)}</span><b class="num">${esc(v)}</b></div>`;
const more=(label,html,open=false)=>`<details ${open?'open':''}><summary>${esc(label)}</summary>${html}</details>`;
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const statute=s=>link('https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-'+s+'.html','Income Tax Act · s.'+s);
function schedule(){
  const {p,exempt,income,basic,extra,partner}=result;
  const form={AB:'5009',ON:'5000',QC:'5005',NU:'5014'}[o.province]+'-S6';
  return row('Family net income after exemption',dollars(income))+
    (o.couple?row('Secondary earner exemption',dollars(exempt)):'')+
    row('Basic phase-in',pct(p.rate)+' over '+dollars(p.floor))+row('Maximum',dollars(p.cap))+
    row('Reduction',pct(p.taper)+' over '+dollars(p.start))+
    row(o.year===2025?'Line 28 · Basic CWB':'Basic CWB',cents(basic))+
    row(o.year===2025?'Line 36 · Disability threshold':'Disability threshold',dollars(p.cutoff))+
    row('Disability reduction',pct(p.extraTaper))+row('Disability supplement',cents(extra+partner))+
    (o.year===2025&&o.province==='ON'?'<p>Line 36 uses $49,389 for a family and $37,740 for a single worker.</p>':'')+
    '<p>'+link('https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/'+form.toLowerCase()+'.html',form+' · '+o.province)+'</p>';
}
function checks(n){
  const f=data.fuzzReport,pe=f.oracle_3_policyengine_canada;
  const findings=data.manifest.registeredFindings.filter(t=>t.theoremName.includes('s'+n.s.replace('.','_')+'_'));
  const declarations=data.manifest.registeredVars.filter(v=>v.clausePath.split('(')[0]===n.s);
  const theorem={'117.1':'CanTax.Props.s117_1_2025_cwb_indexation_chain','257':'CanTax.IR.FormulaIR.excess',
     '111':'CanTax.ITA.s3_s111_8_complementary_slackness'}[n.s];
  if(n.lean<2)return row('Lean 4',proofs[n.lean]);
  return more('Lean 4 · '+proofs[n.lean],
    (n.s==='117'?'<p>Federal brackets and rates use the dated s.117(2) parameters. Select a year above to compare Bill C-4 rates.</p>':'')+
    (n.s==='111'?'<p>s.111(8) · L1_structural. The loss identity has a Lean proof. External oracle coverage remains open.</p>':'')+
    (theorem?'<code>'+theorem+'</code>':'')+
    declarations.map(v=>`<p>${esc(v.clausePath)} · ${esc(v.fidelity)}<br><code>${esc(v.leanDecl)}</code></p>`).join('')+
    findings.map(v=>`<p><code>${esc(v.theoremName)}</code><br>${esc(v.summary)}</p>`).join('')+
    (n.s==='257'?'<p>The excess operator floors negative differences at zero.</p>':'')+
    (n.s==='122.7'||n.s==='3'?more('Four oracle checks',
      '<p>Project comparison across 100,000 synthetic households</p>'+
      row('CaTax · net income',f.oracle_0_catax_s3_net_income.agreement_rate_pct+'%')+
      row('Lean · 2021 base',f.oracle_1_lean_canadian_law_2021_base_formulas.agreement_rate_pct+'%')+
      row('CaTax · basic CWB',f.oracle_2_catax_lexifina_basic_cwb.raw_unfiltered_agreement_pct+'%')+
      row('PolicyEngine · all',pe.agreement_all_pct+'%')+
      row('PolicyEngine · in-scope differences',pe.in_scope_formula_divergent_households)):''));
}
function xml(n){
  const excerpt=index[n.s].clauses?.[child?.p];
  const clause=excerpt ? {
    lims_id_en:excerpt[0],lims_id_fr:excerpt[1],text_en:excerpt[2],text_fr:excerpt[3]
  } : data.clauses[child?.p||n.s];
  const err=data.clauses['3(c)'];
  const issue=n.s==='3'?`<p><mark>3(c) · Missing closing )</mark></p>
    <p>EN · ${esc(err.text_en).replace('paragraph (a), and','paragraph (a)<mark>missing )</mark>, and')}</p>
    <p lang="fr">FR · ${esc(err.text_fr).replace('a))','a)<mark>)</mark>')}</p>`:
    n.defect?`<p><mark>${esc(n.defectNote)}</mark></p>`:'';
  const limit=excerpt?320:950;
  const snippet=(text,fallback)=>esc(text?text.slice(0,limit)+(text.length>limit?'…':''):fallback?fallback+'…':'');
  return more('Bilingual XML · EN / FR'+(n.defect?' · Defect':''),
    issue+`<p>EN · LIMS ${esc(clause?.lims_id_en||n.lidEn)}<br>${snippet(clause?.text_en,n.snipEn)}</p>
    <p lang="fr">FR · ${esc(clause?.lims_id_fr||n.tFr)}<br>${snippet(clause?.text_fr,child?.p?'':n.snipFr)}</p>${statute(n.s)}`,!!child?.p);
}
function evidence(n){
  const cases=index[n.s]?.cases||[];
  const widgets=n.terms.length?more('Defined terms · '+n.terms.length,n.terms.map((d,i)=>
    `<button class="item" data-def="${i}">${esc(d.t)}<small>${esc(d.sc)} · ${esc(d.at)}</small></button>`).join(''),n.s==='122.7'):'';
  const subs=n.subs.length?more('Subsections and clauses',n.subs.map((d,i)=>
    `<button class="item" data-sub="${i}">${esc(d.p)}<small>${esc(d.t)}</small></button>`).join('')):'';
  return `<div class="eyebrow">s.${esc(n.s)} · ${esc(clusters[n.c].short)}</div><h2>${esc(title(n))}</h2>
    ${child?`<p class="accent">${esc(child.p||child.at)} · ${esc(child.t)}</p>`:''}
    <div id="live"></div>
    <p>${n.clauseCnt} clauses · ${n.formulaCnt} formulas · ${n.defCnt} definitions</p>
    ${n.s==='3'||child?.p?xml(n):''}
    ${checks(n)}
    ${['122.7','122.71'].includes(n.s)?more('CRA Schedule 6','<div id="schedule"></div>'):''}
    ${widgets}${subs}
    ${more('Tax Court cases · '+n.tcc.toLocaleString('en-CA'),
      '<p>Section-number mentions in 8,149 decisions</p>'+cases.map(([cite,name,url])=>'<p>'+link(url,cite+' · '+name)+'</p>').join(''))}
    ${n.s==='3'||child?.p?'':xml(n)}<p>${statute(n.s)}</p>`;
}
let chartKey='',chart;
function spark(s){
  const key=JSON.stringify({...o,wage:null,s});
  if(chartKey!==key){
    const points=d3.range(0,75001,250).map(wage=>compute({...o,wage}).values[s]);
    const max=Math.max(1,...points);
    const path=d3.line().x((v,i)=>i).y(v=>72-64*v/max)(points);
    chart={path,max};chartKey=key;
  }
  const {path,max}=chart;
  const x=o.wage/250,y=72-64*result.values[s]/max;
  const choices=s==='117'?years:Object.keys(provinces);
  const compare=choices.map(id=>{
    const patch=s==='117'?{year:id,province:'ON'}:{province:id,year:2025};
    return `<button data-compare="${id}" aria-pressed="${id===(s==='117'?o.year:o.province)}">${id}<span>${cents(compute({...o,...patch}).values[s])}</span></button>`;
  }).join('');
  return `<svg class="curve" viewBox="0 0 300 80" preserveAspectRatio="none" aria-label="Change wages from zero to $75,000">
    <path d="${path}L300 74H0Z" fill="#63e9da10"/><path d="${path}" stroke="#6cf3dd" fill="none" stroke-width="1.7"/>
    <path d="M${x} 1 V76" stroke="#ffffff60" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="4" fill="#8afee2"/></svg>
    <div class="row"><small>$0</small><small>Wages · ${dollars(o.wage)}</small><small>$75k</small></div>
    <small>${s==='117'?'Bill C-4 · Federal tax':'2025 · Provincial comparison'}</small><div class="compare">${compare}</div>`;
}
function refresh(){
  const {s}=selected,{b,p,values,credit,tax}=result;
  const d=delta[s]?.delta;
  let detail='';
  if(s==='122.7'){
    detail=spark(s)+`<div class="gates"><div class="on">1 · Resident<br>Eligible</div>
      <div class="${o.student?'bad':''}">2 · Student<br>${o.student?'Excluded':'Pass'}</div>
      <div class="${o.student&&o.dependant?'on':''}">3 · Dependant<br>${o.student&&o.dependant?'Re-included':'—'}</div></div>`+
      row('Basic benefit',cents(result.basic))+row('Disability',cents(result.extra+result.partner))+
      (o.tie?`<p>A earns ${dollars(o.wage)} plus $30,000 property income. B earns $15,000 and deducts $15,000. This scenario applies the literal claimant rule in s.122.7(1.3)(b).</p>
        <button class="item" data-action="swap">Swap claimant <span>${o.swap?'B':'A'} claims · ${dollars(result.exempt)} exempt</span></button>`:'');
  }else if(s==='117'){
    detail=spark(s)+row('First bracket',pct(b.lowest_rate_bps)+' to '+dollars(b.threshold1_dollars))+
      row('Second bracket',pct(b.rate2_bps))+row('After basic personal credit',cents(Math.max(0,tax-credit)))+
      link('https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html','CRA tax rates');
  }else if(s==='122.71'){
    detail=row('Schedule',o.province==='ON'?'Federal':provinces[o.province]+' override')+row('Basic taper',pct(p.taper))+row('Disability taper',pct(p.extraTaper));
  }else if(s==='117.1'){
    detail=row('First bracket ceiling',dollars(b.threshold1_dollars))+row('CPI factor',result.cpi/1000)+row('Basic personal amount',dollars(b.bpa_max_dollars));
  }else if(s==='118')detail=row('Basic personal amount',dollars(b.bpa_max_dollars))+row('Credit rate',pct(b.lowest_rate_bps))+row('Applied',cents(Math.min(credit,tax)));
  else if(s==='257')detail=row('Income floor',result.rules[s]?'Active':'Inactive')+row('Floor','$0');
  else if(s==='3')detail=row('Employment',dollars(o.wage))+row('Other income',dollars(values[12]/100))+row('RRSP deduction',dollars(o.rrsp));
  else if(s==='111')detail='<p>This household starts without carryforward losses. Excess RRSP deductions do not generate a non-capital loss.</p>';
  const live=s in values?`<span class="big num">${cents(values[s])}</span>`:'';
  const diff=d?`<span class="delta" style="color:${d>0?'#65f6cf':'#ffa479'}">${d>0?'+':''}${cents(d)}</span>`:'';
  $('live').innerHTML=live||detail?`<div class="live">${live}${diff}${detail}</div>`:'';
  if($('schedule'))$('schedule').innerHTML=schedule();
}
function clearScope(){
  scoped=null;$('scope').hidden=true;$('drawer').hidden=!selected;map.scope(null);
}
function highlight(n,d){
  scoped=d;
  const set=new Set(nodes.filter(a=>a===n||d.sc==='Act'||(d.sc==='Part'&&a.part===n.part)||
    (d.sc==='Subdivision'&&index[a.s]?.division===d.sv&&a.part===n.part)).map(a=>a.s));
  $('scope').innerHTML=`<button aria-label="Clear scope">${icon('close')}</button><b>${esc(d.t)}</b> · ${esc(d.sc)} · ${set.size} section${set.size===1?'':'s'}<br><small>${esc(d.at)} · ${esc(d.sv)}</small>`;
  $('scope').hidden=false;$('drawer').hidden=true;map.focus(null);map.scope(set);
}
function select(n,sub){
  hideMenu();clearScope();selected=n;child=sub;
  $('drawer').hidden=false;document.body.classList.add('inspecting');
  $('sheet').innerHTML=evidence(n);$('sheet').style.setProperty('--accent',clusters[n.c].color);
  refresh();$('drawer').scrollTop=0;
  if(child?.sc)highlight(n,child);else map.focus(n);
}
function close(){
  hideMenu();clearScope();selected=null;child=null;map.focus(null);
  document.body.classList.remove('inspecting');$('drawer').hidden=true;
}
$('scope').onclick=()=>{clearScope();if(selected)map.focus(selected)};
$('close').onclick=close;
$('sheet').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {compare,def,sub,action}=b.dataset;
  stop();
  if(compare)update(compare.length===2?{year:2025,province:compare}:{year:+compare,province:+compare===2025?o.province:'ON'});
  if(def!=null)highlight(selected,selected.terms[+def]);
  if(sub!=null)select(selected,selected.subs[+sub]);
  if(action==='swap')update({swap:!o.swap});
};
$('sheet').onpointerdown=e=>{
  const g=e.target.closest('.curve');if(!g)return;
  stop();
  const rect=g.getBoundingClientRect();
  const move=e=>update({wage:Math.max(0,Math.min(75000,Math.round((e.clientX-rect.left)/rect.width*75000)))});
  const end=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end)};
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);move(e);
};
const dialog=$('dialog');
function modal(title,html){
  hideMenu();$('modal').innerHTML=`<button class="close" aria-label="Close">${icon('close')}</button><h2>${title}</h2>${html}`;
  dialog.showModal();dialog.querySelector('button').onclick=()=>dialog.close();
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('guide').onclick=()=>modal('The Living Tax Star-Map',`
  <p>Explore 762 sections of Canada’s Income Tax Act. Drag to pan, scroll or pinch to zoom, and select a star for its evidence. Press / to search or Esc to close.</p>
  <h3>Map lenses</h3>${Object.entries(lenses).map(([k,v])=>row(k,v)).join('')}
  <p>Mint rings mark G1–G6 proofs. Violet marks structural checks. A pink halo marks disagreement in the CWB oracle study. Amber notches flag XML defects.</p>
  <h3>Pathways</h3><p>Cyan carries income, violet carries deductions, amber marks gates, and red marks overrides. Zoom into a section to see its clauses and gold defined terms.</p>
  <h3>Simulation</h3><p>Change wages or play a sweep. Teal pulses show increases and activations. Coral shows decreases and exclusions. Select CWB for benefit details. Household settings include disability, a full-time student and eligible dependants.</p>
  <p>The simulation assumes a resident adult, no prior losses and a $15,000 spouse wage for couples. Federal tax shows the first two brackets and the basic personal credit. Provincial CWB comparisons use 2025 schedules.</p>`);
function search(){
  modal('Search the Act','<input id="query" placeholder="Section or defined term" aria-label="Section or defined term" autocomplete="off"><div id="results"></div>');
  const q=$('query');q.focus();
  function render(){
    const word=q.value.toLowerCase().trim().replace(/^s\.?\s*(?=\d)/,'');
    const hits=[];
    const add=(n,sub,label,hint,rank)=>hits.push({n,sub,label,hint,rank});
    for(const n of nodes){
      const s=n.s.toLowerCase();
      if(!word&&!['3','5','117','122.7','122.71','111','257','248'].includes(s))continue;
      if(s.startsWith(word)||title(n).toLowerCase().includes(word))add(n,null,'s.'+n.s,title(n),s===word?0:s.startsWith(word)?2:4);
      if(word.includes('('))for(const sub of n.subs)if(sub.p.toLowerCase().startsWith(word))add(n,sub,sub.p,sub.t,1);
    }
    if(word)for(const d of terms)if(d.t.toLowerCase().includes(word))add(bySection.get(d.sec),d,d.t,d.at+' · '+d.sc,d.t.toLowerCase()===word?0:3);
    hits.sort((a,b)=>a.rank-b.rank);
    $('results').innerHTML=hits.slice(0,60).map((a,i)=>`<button class="item" data-i="${i}">${esc(a.label)}<small>${esc(a.hint)}</small></button>`).join('')||'<p>No matches</p>';
    $('results').onclick=e=>{const a=hits[e.target.closest('button')?.dataset.i];if(a){dialog.close();select(a.n,a.sub)}};
  }
  q.oninput=render;q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('results').querySelector('button')?.click()}};render();
}
$('search').onclick=search;
document.addEventListener('keydown',e=>{
  if(dialog.open)return;
  if(e.key==='Escape'){if(!menu.hidden)hideMenu();else if(scoped)$('scope').click();else close()}
  if(e.key==='/'){e.preventDefault();search()}
  if(e.key==='+'||e.key==='=')map.step(true);
  if(e.key==='-')map.step(false);
});
})();
