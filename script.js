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

const form = document.getElementById("productForm");
const productName = document.getElementById("productName");
const quantity = document.getElementById("quantity");
const price = document.getElementById("price");
const feedback = document.getElementById("feedback");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = productName.value.trim();
  const count = Number(quantity.value);
  const amount = price.value.trim();

  if (!name) {
    feedback.textContent = "Enter a product name.";
    productName.focus();
    return;
  }
  if (!Number.isInteger(count) || count < 1 || count > 999) {
    feedback.textContent = "Enter a whole quantity from 1 to 999.";
    quantity.focus();
    return;
  }
  if (!/^(?:\d{1,6}(?:\.\d{1,2})?|\.\d{1,2})$/.test(amount)) {
    feedback.textContent = "Enter a price from 0 to 999999.99, like 1.25.";
    price.focus();
    return;
  }

  receipt.items.push({ name, quantity: count, unitPrice: Number(amount) });
  renderReceipt(receipt);
  feedback.textContent = "Added " + count + " × " + name + ". Total " +
    document.getElementById("totalAmount").textContent;
  form.reset();
  productName.focus();
});
