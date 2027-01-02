// Run with node receipt.test.js. Simulate the table and form without a browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
const fields = {};
for (const [, id] of html.matchAll(/id="([^"]+)"/g)) {
  fields[id] = {
    addEventListener(event, handler) { this[event] = handler; },
    focus() {}
  };
}
let rows = [];
fields.receiptItems.replaceChildren = () => { rows = []; };
fields.receiptItems.insertRow = () => {
  const cells = [];
  rows.push(cells);
  return { insertCell() { const cell = {}; cells.push(cell); return cell; } };
};
fields.productForm.reset = () => { fields.quantity.value = '1'; };
vm.runInNewContext(fs.readFileSync('script.js', 'utf8'), {
  document: { getElementById: id => fields[id] }
});
function add(name, count, price) {
  fields.productName.value = name;
  fields.quantity.value = count;
  fields.price.value = price;
  fields.productForm.submit({ preventDefault() {} });
}
assert.equal(fields.totalAmount.textContent, '$21.73');
for (const input of [[' ',1,'1'],['Tea',0,'1'],['Tea',1.5,'1'],['Tea',1,'-1'],['Tea',1,'1.234'],['Tea',1,'']]) {
  add(...input);
  assert.equal(rows.length, 2);
  assert.equal(fields.totalAmount.textContent, '$21.73');
}
add(' Tea ',2,'1.25');
assert.deepEqual(rows[2].map(cell => cell.textContent), ['Tea',2,'$1.25','$2.50']);
assert.equal(fields.totalAmount.textContent, '$24.38');
add('Candy',3,'.10');
assert.equal(rows.length, 4);
assert.equal(fields.totalAmount.textContent, '$24.70');
console.log('Receipt checks passed');
