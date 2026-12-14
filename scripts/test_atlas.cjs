// Run with node scripts/test_atlas.cjs. All expected currency outputs are cents.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
global.window = global;
require('../web/data/cantax_atlas_bundle.js');
require('../web/data/atlas_index.js');
require('../web/model.js');
const {compute, changes} = CanTax;
const {galaxy, sweeps} = CANTAX_ATLAS_DATA;
assert.equal(galaxy.nodes.length, 762);
assert.equal(galaxy.nodes.filter(n => n.tcc).length, 556);
for (const n of galaxy.nodes) {
  assert.equal(n.defs.length + CANTAX_INDEX[n.s].terms.length, n.defCnt);
  for (const {p} of n.subs) {
    const excerpt = CANTAX_INDEX[n.s].clauses?.[p];
    const full = CANTAX_ATLAS_DATA.clauses[p];
    assert.ok((full?.text_en && full?.text_fr) || (excerpt?.[2] && excerpt?.[3]), p);
  }
  if (n.tcc) assert.ok(CANTAX_INDEX[n.s].cases.length);
}
for (const file of fs.readdirSync(path.join(__dirname, '../web'), {recursive:true})) {
  if (/\.(html|js|css|py)$/.test(file)) {
    const text = fs.readFileSync(path.join(__dirname, '../web', file), 'utf8');
    assert.ok(!/[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text), file);
  }
}

for (const [province,total] of Object.entries({ON:41125,AB:42385,NU:129428,QC:0})) {
  assert.equal(compute({province}).total,total);
}
const tie = {wage:15000, couple:true, tie:true};
assert.equal(compute(tie).total,65885);
assert.equal(compute({...tie,swap:true}).total,281300);
assert.equal(compute({couple:true}).p.cutoff,49389);
assert.equal(compute({dependant:true}).p.cutoff,49389);
assert.equal(compute({student:true}).total,0);
assert.equal(compute({student:true,dependant:true}).total,215885);
assert.equal(compute({rrsp:15000,wage:9000}).net,0);
assert.equal(compute({rrsp:15000,wage:9000}).rules[257],true);
assert.equal(compute({province:'QC',wage:13000}).basic,381206);
assert.equal(compute({province:'QC',dependant:true,wage:13000}).basic,204400);
assert.equal(compute({province:'QC',dependant:true,couple:true}).p.cap,3808.23);
const nu = {province:'NU', disability:true};
assert.equal(compute(nu).p.taper,400);
assert.equal(compute({...nu,dependant:true}).p.taper,800);
assert.equal(compute(nu).p.extraTaper,1200);
assert.equal(compute({...nu,couple:true,both:true}).p.extraTaper,600);
for (const [year, tax, credit] of [[2024,525000,235575],[2025,507500,233871],[2026,490000,230328]]) {
  const r = compute({year});
  assert.equal(r.tax,tax);
  assert.equal(r.credit,credit);
}
assert.equal(compute({year:2025,wage:75000}).tax,1193250);
assert.deepEqual(changes(compute({}),compute({})),{});
assert.deepEqual(Object.keys(changes(compute({}),compute({province:'NU'}))).sort(),['122.7','122.71']);
assert.equal(changes(compute({}),compute({province:'NU'}))['122.7'].delta,88303);
assert.ok(!changes(compute({wage:20000}),compute({wage:21000}))['122.7']);
assert.ok(!changes(compute({}),compute({wage:40000}))['118']);
for (const row of sweeps.single_dtc_2025_ON)
  assert.equal(compute({wage:row.income,disability:true}).total,Math.round(row.schedule6_cents_total*100));
for (const row of sweeps.dual_earner_couple_2025_ON_spouse15k)
  assert.equal(compute({wage:row.primary_income,couple:true}).basic,Math.round(row.cantax_basic*100));
for (const row of sweeps.provincial_single_2025_comparison) {
  for (const province of ['ON','AB','NU'])
    assert.equal(compute({province,wage:row.income}).total,Math.round(row[province==='ON'?'ON_Fed':province]*100));
  // The bundle rounds Quebec's cap and taper start to dollars. 5005-S6 retains cents.
  const qc = compute({province:'QC',wage:row.income}).total;
  assert.ok(Math.abs(qc-Math.round(row.QC*100))<=7);
}
console.log('Atlas data, CJK scan, simulation and propagation checks passed.');
