import { describe, expect, it } from 'vitest';
import { getIndicators, indicators, meetsTarget, referralCategories, breakdownByType } from './rbkp-data';

describe('RBKP target rules',()=>{
 const rules = [
  ['bridging',100,'min'],['tracking',100,'min'],['uptime',99,'min'],
  ['mttr',30,'max'],['complaints',95,'min'],['service',85,'min'],
  ['classification',85,'min'],['duration',25,'max'],['transfers',2,'max'],
 ] as const;
 for(const [id,target,direction] of rules) it(`${id} uses target ${target} (${direction})`,()=>{
  const indicator=indicators.find(i=>i.id===id);
  expect(indicator?.target).toBe(target);
  expect(indicator?.direction).toBe(direction);
  expect(meetsTarget({value:target,target,direction})).toBe(true);
  expect(meetsTarget({value:direction==='min'?target-0.1:target+0.1,target,direction})).toBe(false);
 });
 it('national uptime does not change under geographic or facility filters',()=>{
  expect(getIndicators('2026',false).find(i=>i.id==='uptime')?.value).toBe(99.4);
  expect(getIndicators('2026',true).find(i=>i.id==='uptime')?.value).toBe(99.4);
 });
 it('groups two Input, five Proses, and two Output metrics',()=>{
  expect(indicators.filter(i=>i.stage==='Input')).toHaveLength(2);
  expect(indicators.filter(i=>i.stage==='Proses')).toHaveLength(5);
  expect(indicators.filter(i=>i.stage==='Output')).toHaveLength(2);
 });
});

describe('referral category rules',()=>{
 for(const id of ['bridging','uptime','mttr','complaints']) it(`${id} remains aggregate for every referral category`,()=>{
  for(const period of ['2025','2026']) for(const scoped of [false,true]){
   const baseline=getIndicators(period,scoped).find(i=>i.id===id);
   for(const category of referralCategories) expect(getIndicators(period,scoped,category.value).find(i=>i.id===id)).toEqual(baseline);
  }
 });
 for(const id of ['tracking','service','classification','duration','transfers']) it(`${id} has distinct category values and targets and restores aggregate`,()=>{
  const aggregate=indicators.find(i=>i.id===id);
  if(!aggregate) throw new Error(`Missing ${id}`);
  const rows=breakdownByType(aggregate,'2026',false);
  expect(rows).toHaveLength(3);
  expect(new Set(rows?.map(r=>r.value)).size).toBe(3);
  expect(new Set(rows?.map(r=>r.target)).size).toBe(3);
  for(const row of rows??[]){
   expect(row.target).not.toBe(aggregate.target);
   const filtered=getIndicators('2026',false,row.type).find(i=>i.id===id);
   expect(filtered?.value).toBe(row.value);
   expect(filtered?.target).toBe(row.target);
  }
  expect((rows??[]).reduce((sum,r)=>sum+r.value,0)/3).not.toBeCloseTo(aggregate.value,3);
  expect(getIndicators('2026',false,'all').find(i=>i.id===id)).toEqual(aggregate);
 });
});