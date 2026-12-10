const test = require('node:test');
const assert = require('node:assert');
const { validate, overLimit, RATE } = require('./contact-rules');

const ok = { from: 'a@b.co', subject: 'Hi', message: 'Hello' };

test('accepts a valid message and trims it', () => {
    assert.deepStrictEqual(validate({ ...ok, subject: '  Hi  ' }), ok);
});

test('rejects a body that is not an object', () => {
    assert.ok(validate(null).error);
    assert.ok(validate('text').error);
});

test('rejects a bad email, an empty subject and an overlong message', () => {
    assert.ok(validate({ ...ok, from: 'not-an-email' }).error);
    assert.ok(validate({ ...ok, subject: '   ' }).error);
    assert.ok(validate({ ...ok, message: 'x'.repeat(501) }).error);
    assert.ok(!validate({ ...ok, message: 'x'.repeat(500) }).error);
});

test('caps sends per IP within the window, then allows again', () => {
    const t0 = 1_000_000;
    for (let i = 0; i < RATE.max; i++) assert.strictEqual(overLimit('1.2.3.4', t0 + i), false);
    assert.strictEqual(overLimit('1.2.3.4', t0 + RATE.max), true);
    assert.strictEqual(overLimit('5.6.7.8', t0), false);
    assert.strictEqual(overLimit('1.2.3.4', t0 + RATE.windowMs + RATE.max), false);
});
