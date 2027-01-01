const receipt = {
  items: [
    { name: "Coffee", quantity: 3, unitPrice: 5.50 },
    { name: "Bagel", quantity: 1, unitPrice: 4.00 }
  ],
  taxRate: 0.06
};

function formatMoney(cents) {
  return "$" + (cents / 100).toFixed(2);
}

function renderReceipt(receipt) {
  const tableBody = document.getElementById("receiptItems");
  tableBody.replaceChildren();
  let subtotalCents = 0;

  for (const item of receipt.items) {
    const unitCents = Math.round(item.unitPrice * 100);
    const amountCents = unitCents * item.quantity;
    subtotalCents += amountCents;

    const row = tableBody.insertRow();
    row.insertCell().textContent = item.name;
    row.insertCell().textContent = item.quantity;
    row.insertCell().textContent = formatMoney(unitCents);
    row.insertCell().textContent = formatMoney(amountCents);
  }

  // Round tax once, after adding up all the items.
  const taxCents = Math.round(subtotalCents * receipt.taxRate);
  document.getElementById("subtotalAmount").textContent = formatMoney(subtotalCents);
  document.getElementById("taxAmount").textContent = formatMoney(taxCents);
  document.getElementById("totalAmount").textContent = formatMoney(subtotalCents + taxCents);
}

renderReceipt(receipt);

const printButton = document.getElementById("printButton");
printButton.addEventListener("click", function () {
  window.print();
});
