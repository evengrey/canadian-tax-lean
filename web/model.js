// Inputs in dollars. Schedule 6 amounts are rounded half up on each line, in cents.
'use strict';
window.CanTax = (() => {
  const {paramsCwb, params117} = window.CANTAX_ATLAS_DATA;
  const defaults = {year:2025, province:'ON', wage:35000, couple:false, tie:false, swap:false,
    disability:false, both:false, student:false, dependant:false, rrsp:0};
  const round = x => Math.round(100*x);
  const line = (base, floor, rate) => Math.floor((Math.max(0,round(base-floor))*rate+5000)/10000);

  function schedule(o) {
    const {year,province,couple,dependant} = o;
    // The provincial agreements in this snapshot are for 2025 only.
    if (province !== 'ON' && year !== 2025) throw RangeError('Provincial schedule requires 2025');
    const p = province === 'ON' ? paramsCwb.federal_standard_schedule_by_year[year]
      : paramsCwb.provincial_reconfigurations_2025[province];
    const family = couple || dependant;
    const rules = {
      floor:p.work_floor_basic_dollars, rate:p.phase_in_rate_bps,
      cap:family?p.max_family_dollars:p.max_single_dollars,
      start:family?p.phase_out_family_dollars:p.phase_out_single_dollars,
      taper:family?p.phase_out_family_rate_bps:p.phase_out_rate_bps,
      exempt:p.secondary_earner_exemption_dollars, extraFloor:p.work_floor_disability_dollars,
      extraRate:p.disability_phase_in_rate_bps, extraCap:p.max_disability_dollars,
      cutoff:family?p.sched6_disability_threshold_family_dollars:p.sched6_disability_threshold_single_dollars,
      extraTaper:couple && o.both && o.disability?p.phase_out_dual_disability_bps:p.disability_phase_out_rate_bps
    };
    // CRA 5005-S6 E (25), lines 17, 19, 21, 24, 32, 34 and 36.
    if (province==='QC') {
      const i = Number(couple)+2*Number(dependant);
      Object.assign(rules,{floor:couple?3600:2400,rate:[3730,3730,2000,2390][i],
        cap:[3812.06,5943.38,2044,3808.23][i],start:[14170.05,21787.19,14341.56,22007.75][i],
        extraRate:couple?2000:4000,extraCap:851.31,cutoff:[33230.35,51504.09,24561.56,41048.90][i]});
    }
    return rules;
  }

  function compute(input) {
    const o = {...defaults,...input};
    const {year,wage,couple,tie,swap,student,dependant,province} = o;
    const p = schedule(o), b = params117.federal_brackets[year];
    const spouse = couple?15000:0;
    // In the claimant experiment A also has $30k of property income. B deducts $15k.
    const property = tie?30000:0, rrsp = tie?0:o.rrsp;
    const raw = wage+property-rrsp, net = Math.max(0,raw);
    const spouseNet = tie?0:spouse;
    // Subdivision E excess does not create a non-capital loss. No opening losses.
    const loss = 0, taxable = Math.max(0,net-loss);
    const tax = Math.round((Math.min(taxable,b.threshold1_dollars)*b.lowest_rate_bps+
      Math.max(0,taxable-b.threshold1_dollars)*b.rate2_bps)/100);
    const credit = line(b.bpa_max_dollars,0,b.lowest_rate_bps);
    const eligible = !student || dependant;
    // s.122.7(1.3)(b) treats the claimant as primary on equal wages.
    const primaryA = wage>spouse || (wage===spouse && !swap);
    const exempt = Math.min(wage,spouse,p.exempt,primaryA?spouseNet:net);
    const income = net+spouseNet-exempt;
    const gross = Math.min(round(p.cap),line(wage+spouse,p.floor,p.rate));
    const reduction = line(income,p.start,p.taper);
    const basic = eligible?Math.max(0,gross-reduction):0;
    const supplement = earned => Math.max(0,Math.min(round(p.extraCap),line(earned,p.extraFloor,p.extraRate))
      -line(income,p.cutoff,p.extraTaper));
    const extra = eligible && o.disability ? supplement(swap?spouse:wage):0;
    const partner = eligible && couple && o.both && o.disability ? supplement(swap?wage:spouse):0;
    const total = basic+extra+partner;
    const cpi = params117.cpi_indexation_factors_milli[year];
    // Each signal has a cent amount and/or an activation signature. Only changes propagate.
    const values = {'5':round(wage),'9':0,'12':round(property),'38':0,'146':round(rrsp+(tie?15000:0)),
      '60':round(rrsp+(tie?15000:0)),'3':round(net),'111':round(loss),'2':round(taxable),
      '117.1':round(b.threshold1_dollars),'117':tax,'118':credit,'122.7':total};
    const rules = {'257':raw<0,'117.1':cpi,'117':b.lowest_rate_bps,'118':b.lowest_rate_bps,
      '122.71':province,'122.7':[eligible,student,dependant,couple,swap,o.disability,o.both,
        province,year,wage+spouse>p.floor,income>p.start,o.disability && income>p.cutoff].join('/')};
    return {values,rules,p,b,net,income,eligible,exempt,gross,reduction,basic,extra,partner,total,tax,credit,cpi};
  }
  function changes(before, after) {
    const result = {};
    for (const s of Object.keys({...after.values,...after.rules})) {
      const delta = (after.values[s]??0)-(before.values[s]??0);
      if (delta || before.rules[s]!==after.rules[s]) {
        let up = delta>0;
        if (!delta) up = s==='122.71'?after.rules[s]!=='ON':s==='122.7'?after.eligible:
          Number(after.rules[s])>Number(before.rules[s]);
        result[s] = {delta,up};
      }
    }
    return result;
  }
  return {compute,changes,defaults};
})();
