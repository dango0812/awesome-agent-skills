import { test } from 'node:test';
import assert from 'node:assert/strict';
import { settingsSchema } from './settings-schema.ts';

const base = {
  name: '김민지',
  email: 'minji@example.com',
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
  notifyEmail: true,
  notifySms: false,
};

function fieldErrors(input: unknown) {
  const r = settingsSchema.safeParse(input);
  if (r.success) return {};
  return Object.fromEntries(r.error.issues.map((i) => [i.path.join('.'), i.message]));
}

test('valid settings without password change pass', () => {
  assert.equal(settingsSchema.safeParse(base).success, true);
});

test('name and email are trimmed', () => {
  const r = settingsSchema.parse({ ...base, name: '  김민지 ', email: ' minji@example.com ' });
  assert.equal(r.name, '김민지');
  assert.equal(r.email, 'minji@example.com');
});

test('blank name and whitespace-only name fail', () => {
  assert.ok(fieldErrors({ ...base, name: '' }).name);
  assert.ok(fieldErrors({ ...base, name: '   ' }).name);
});

test('name over 50 chars fails, 50 passes', () => {
  assert.ok(fieldErrors({ ...base, name: 'a'.repeat(51) }).name);
  assert.equal(settingsSchema.safeParse({ ...base, name: 'a'.repeat(50) }).success, true);
});

test('empty email asks for input, bad email asks for format', () => {
  assert.equal(fieldErrors({ ...base, email: '' }).email, '이메일을 입력하세요.');
  assert.equal(fieldErrors({ ...base, email: 'minji@' }).email, 'name@example.com 형식으로 입력하세요.');
});

test('any password field filled requires all three', () => {
  const e = fieldErrors({ ...base, newPassword: 'newpass123' });
  assert.ok(e.currentPassword);
  assert.ok(e.confirmPassword);
  assert.equal(e.newPassword, undefined);
});

test('new password shorter than 8 fails, 8 passes', () => {
  assert.ok(fieldErrors({ ...base, currentPassword: 'old-pass-123', newPassword: 'short7!', confirmPassword: 'short7!' }).newPassword);
  assert.equal(
    settingsSchema.safeParse({ ...base, currentPassword: 'old-pass-123', newPassword: 'exactly8', confirmPassword: 'exactly8' }).success,
    true,
  );
});

test('new password over 72 fails', () => {
  const p = 'a'.repeat(73);
  assert.ok(fieldErrors({ ...base, currentPassword: 'old-pass-123', newPassword: p, confirmPassword: p }).newPassword);
});

test('confirmation mismatch lands on confirmPassword', () => {
  const e = fieldErrors({ ...base, currentPassword: 'old-pass-123', newPassword: 'newpass123', confirmPassword: 'newpass124' });
  assert.deepEqual(Object.keys(e), ['confirmPassword']);
});

test('new password equal to current fails', () => {
  const e = fieldErrors({ ...base, currentPassword: 'samepass1', newPassword: 'samepass1', confirmPassword: 'samepass1' });
  assert.ok(e.newPassword);
});

test('password errors show together with a name error', () => {
  const e = fieldErrors({ ...base, name: '', newPassword: 'newpass123', confirmPassword: 'x' });
  assert.ok(e.name);
  assert.ok(e.currentPassword);
  assert.ok(e.confirmPassword);
});

test('notification flags pass through', () => {
  const r = settingsSchema.parse({ ...base, notifyEmail: false, notifySms: true });
  assert.equal(r.notifyEmail, false);
  assert.equal(r.notifySms, true);
});
