import test from 'node:test';
import assert from 'node:assert/strict';
import { isEmail, isPasswordValid, isAddress, isFutureDate } from '../js/utils/validator.js';

test('isEmail accepts a plain address and rejects a malformed one', () => {
    assert.equal(isEmail('student@example.com'), true);
    assert.equal(isEmail('student.example.com'), false);
    assert.equal(isEmail('a@b'), false);
});

test('isPasswordValid requires six characters', () => {
    assert.equal(isPasswordValid('123456'), true);
    assert.equal(isPasswordValid('12345'), false);
    assert.equal(isPasswordValid(undefined), false);
});

test('isAddress rejects empty and one-letter values', () => {
    assert.equal(isAddress('Lenina 12'), true);
    assert.equal(isAddress('  '), false);
    assert.equal(isAddress('x'), false);
});

test('isFutureDate rejects past and unparsable values', () => {
    assert.equal(isFutureDate('2099-01-01T10:00'), true);
    assert.equal(isFutureDate('2000-01-01T10:00'), false);
    assert.equal(isFutureDate('not a date'), false);
});
