import { describe, expect, it } from 'vitest';
import { getIndicators, indicators, meetsTarget } from './rbkp-data';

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