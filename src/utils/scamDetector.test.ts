import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeMessage,
  SAMPLE_SCAMS,
  VERDICT_TRANSLATIONS,
  type LanguageCode,
  type VerdictLevel,
} from './scamDetector';

test('all 3 sample scams trigger Danger (66-100) with multiple signals', () => {
  for (const sample of SAMPLE_SCAMS) {
    const result = analyzeMessage(sample.text);
    assert.equal(result.verdict, 'danger', `${sample.title} should be danger, got ${result.verdict} (${result.score})`);
    assert.ok(result.score >= 66 && result.score <= 100, `${sample.title} score out of Danger range: ${result.score}`);
    assert.ok(result.signals.length >= 3, `${sample.title} should detect at least 3 signals`);
  }
});

test('everyday safe messages return Safe (0-30)', () => {
  const safeMessages = [
    'Hey Mom, reached home safely. Call me tomorrow morning.',
    'Let us meet at the coffee shop at 5:30 PM.',
    'Your OTP is 482910 for login.',
    'Call me at 9876543210 when you arrive.',
  ];

  for (const msg of safeMessages) {
    const result = analyzeMessage(msg);
    assert.equal(result.verdict, 'safe', `Expected safe for "${msg}", got ${result.verdict} (${result.score})`);
    assert.ok(result.score >= 0 && result.score <= 30, `Expected score <= 30, got ${result.score}`);
  }
});

test('single suspicious link or moderate warning maps to Caution (31-65)', () => {
  const shortened = analyzeMessage('Check out this document: https://bit.ly/3xYz90');
  assert.equal(shortened.verdict, 'caution');
  assert.ok(shortened.score >= 31 && shortened.score <= 65);
  assert.ok(shortened.signals.some((s) => s.category === 'link'));

  const urgentWarning = analyzeMessage('Urgent: please verify now before midnight.');
  assert.equal(urgentWarning.verdict, 'caution');
  assert.ok(urgentWarning.score >= 31 && urgentWarning.score <= 65);
});

test('detects IP links, unusual domains, lookalike brands, and UPI/phone payment traps', () => {
  const ipLink = analyzeMessage('Open http://192.168.1.45/kyc urgently');
  assert.ok(ipLink.signals.some((s) => s.id === 'link-ip'));

  const lookalike = analyzeMessage('Verify your account at https://sbi-kyc-help.xyz/login');
  assert.ok(lookalike.signals.some((s) => s.id.startsWith('link-brand-')));
  assert.ok(lookalike.signals.some((s) => s.id.startsWith('link-tld-')));
  assert.equal(lookalike.verdict, 'danger');

  const upiTrap = analyzeMessage('Send Rs 100 to claim-bonus@okaxis to receive your lottery prize');
  assert.ok(upiTrap.signals.some((s) => s.id === 'payment-upi-request'));
  assert.equal(upiTrap.verdict, 'danger');

  const phoneTrap = analyzeMessage('Call +91 9876543210 immediately and share your OTP');
  assert.ok(phoneTrap.signals.some((s) => s.id === 'payment-phone-request'));
  assert.ok(phoneTrap.score >= 55);
});

test('empty or whitespace input returns score 0 and safe verdict with no signals', () => {
  const empty = analyzeMessage('   ');
  assert.equal(empty.score, 0);
  assert.equal(empty.verdict, 'safe');
  assert.equal(empty.signals.length, 0);
});

test('hardcoded translations exist for English, Kannada, and Hindi across all verdicts', () => {
  const languages: LanguageCode[] = ['en', 'kn', 'hi'];
  const verdicts: VerdictLevel[] = ['safe', 'caution', 'danger'];

  for (const lang of languages) {
    for (const verdict of verdicts) {
      const copy = VERDICT_TRANSLATIONS[lang][verdict];
      assert.ok(copy.label.trim().length > 0);
      assert.ok(copy.reason.trim().length > 20);
      assert.ok(copy.nextStep.trim().length > 10);
    }
  }
});
