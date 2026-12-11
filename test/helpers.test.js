import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, formatPrice, formatDate } from '../js/utils/helpers.js';

test('escapeHtml neutralises markup', () => {
    assert.equal(
        escapeHtml('<script>alert(1)</script>'),
        '&lt;script&gt;alert(1)&lt;/script&gt;'
    );
    assert.equal(escapeHtml('a "b" & c'), 'a &quot;b&quot; &amp; c');
    assert.equal(escapeHtml(null), '');
});

test('formatPrice adds the rouble sign', () => {
    assert.equal(formatPrice(250), '250 ₽');
    assert.equal(formatPrice(undefined), '0 ₽');
});

test('formatDate prints DD.MM.YYYY', () => {
    assert.equal(formatDate('2026-03-05T12:00:00Z'), '05.03.2026');
    assert.equal(formatDate(''), '');
});
