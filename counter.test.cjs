const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync('index.html', 'utf8');
const elements = {};
global.document = {
  querySelector(selector) {
    assert.ok(html.includes('id="' + selector.slice(1) + '"'));
    return elements[selector] ??= {};
  }
};
require('./counter.js');
elements['#add'].onclick();
elements['#add'].onclick();
assert.equal(elements['#count'].textContent, '۲');
elements['#reset'].onclick();
assert.equal(elements['#count'].textContent, '۰');
elements['#add'].onclick();
assert.equal(elements['#count'].textContent, '۱');
