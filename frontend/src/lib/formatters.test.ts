import { describe, expect, it } from 'vitest';
import { formatWeightKg, maskNic, normalizePlate } from './formatters';

describe('SFGPACS formatters', () => {
  it('masks Sri Lankan old and new NIC formats safely for UI tables', () => {
    expect(maskNic('812451234V')).toBe('81245****V');
    expect(maskNic('199423401234')).toBe('19942****4');
    expect(maskNic('1234')).toBe('****');
  });

  it('normalizes license plate strings to uppercase with single spaces', () => {
    expect(normalizePlate('  wp  kx-4567 ')).toBe('WP KX-4567');
  });

  it('formats weighbridge kg values cleanly', () => {
    expect(formatWeightKg(18420)).toBe('18,420 kg');
    expect(formatWeightKg(1250.5)).toBe('1,250.5 kg');
  });
});
