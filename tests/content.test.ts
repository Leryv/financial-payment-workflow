import { describe, expect, it } from 'vitest';
import { profile } from '../src/data/profile';
import { project02 } from '../src/data/project02';
import {
  getVisibleChannels,
  getVisibleContribution,
  getVisibleStatus,
  isLinkValid,
} from '../src/lib/visibility';

const BANNED_WORDS = [
  'expert',
  'guru',
  'ninja',
  'rockstar',
  '10x',
  'world-class',
  'revolutionary',
  'cutting-edge',
  'best-in-class',
  'the best',
  'passionate',
  'synergy',
  'ahli',
  'terbaik',
  'revolusioner',
  '100% satisfaction',
];

describe('Project 02 content and visibility rules', () => {
  it('uses valid slug, concise summary <= 160 chars, and hides unconfirmed badges', () => {
    expect(project02.slug).toBe('financial-payment-workflow');
    expect(project02.summary.length).toBeLessThanOrEqual(160);
    expect(project02.statusConfirmed).toBe(false);
    expect(project02.contributionConfirmed).toBe(false);
    expect(getVisibleStatus(project02)).toBeNull();
    expect(getVisibleContribution(project02)).toBeNull();
  });

  it('includes confirmed LPT expansion and omitted edge-case confidentiality note', () => {
    const serialized = JSON.stringify(project02);
    expect(serialized).toContain('Lembar Pengantar Transaksi');
    expect(serialized).toContain(
      'Failure and edge-case handling details are omitted for confidentiality.',
    );
  });

  it('contains no banned hype words', () => {
    const serialized = JSON.stringify({ profile, project02 });
    for (const word of BANNED_WORDS) {
      expect(serialized.toLowerCase()).not.toMatch(
        new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'),
      );
    }
  });

  it('validates contact schemes and keeps GitHub hidden by default', () => {
    expect(profile.showGithub).toBe(false);
    expect(getVisibleChannels(profile).map((c) => c.id)).toEqual([
      'email',
      'whatsapp',
      'linkedin',
      'instagram',
    ]);
    expect(isLinkValid('mailto:andikaibnumubarok1@gmail.com', 'email')).toBe(true);
    expect(isLinkValid('https://wa.me/6281384271014', 'whatsapp')).toBe(true);
    expect(isLinkValid('https://wa.me/+6281384271014', 'whatsapp')).toBe(false);
  });
});
