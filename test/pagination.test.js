import test from 'node:test';
import assert from 'node:assert/strict';
import { renderPagination } from '../js/components/Pagination.js';

test('renderPagination builds one link per page', () => {
    const html = renderPagination(1, 4, '', false);
    assert.equal((html.match(/<a /g) || []).length, 4);
});

test('renderPagination marks the current page and keeps the filters', () => {
    const html = renderPagination(2, 3, 'PriceAsc', true);
    assert.match(html, /class="active" href="\?page=2&sorting=PriceAsc&vegetarian=true"/);
    assert.match(html, /href="\?page=1&sorting=PriceAsc&vegetarian=true"/);
});
