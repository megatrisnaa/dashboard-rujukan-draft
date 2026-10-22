import { describe, expect, it } from 'vitest';
import { getIndicators } from './rbkp-data';
import { referralVolumeFactors, getReferralOutput, facilityOutput, summaryCsv } from './referral-analytics';

describe('shared referral analytics',()=>{
 it('restores aggregate volumes and preserves total category volume',()=>{
  expect(referralVolumeFactors.all).toBe(1);
  expect(referralVolumeFactors['rawat-jalan']+referralVolumeFactors['rawat-inap']+referralVolumeFactors.igd).toBe(1);
  expect(120000*referralVolumeFactors['rawat-inap']).toBe(36000);
 });
 it('uses the same category duration and transfer values as Overview',()=>{
  const overview=getIndicators('2026',false,'rawat-inap');
  const output=getReferralOutput('2026',false,'rawat-inap');
  expect(output.duration).toBe(26.3);
  expect(output.transfers).toBe(1.9);
  expect(output.duration).toBe(overview.find(i=>i.id==='duration')?.value);
  expect(output.transfersTarget).toBe(overview.find(i=>i.id==='transfers')?.target);
  expect(getReferralOutput('2026',false,'all').duration).toBe(24.4);
  expect(facilityOutput(23.2,24.4,24.4)).toBe(23.2);
 });
 it('encodes five CSV fields without splitting Indonesian decimal target labels',()=>{
  const csv=summaryCsv([['Perpindahan',1.9,'kali','≤ 1,8 kali']],'rawat-inap','Rawat Inap');
  expect(csv.split('\n')[1]).toBe('"Perpindahan","1.9","kali","≤ 1,8 kali","Rawat Inap"');
 });
});