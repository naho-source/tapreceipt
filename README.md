# tapreceipt
A paperless receipt platform using NFC and QR codes.
# TapReceipt

TapReceipt is a paperless receipt platform that allows customers to access digital receipts using NFC tags or QR codes.

## Problem

Paper receipts are easily lost, create waste, and make tracking purchases difficult.

## MVP Features

- Merchants can create digital receipts
- Each receipt has a unique link
- Customers can open receipts using QR codes or NFC tags
- Merchants can view previously created receipts

## Project Status

Day 1: Development environment and GitHub repository setup.

Day 2: Built the first HTML digital receipt with item quantities, prices, tax, and total.

Day 3: Added basic styling and made the receipt layout work better on smaller screens

Day 4: Added a JavaScript button for printing the digital receipt

Day 5: Practiced using a Git branch and added store addresses and phone details to the receipt 

Day 6: Connected the receipt details and totals to JavaScript using one receipt object. Practiced updating HTML with the DOM so changing item names, quantities, or prices updates the receipt after refreshing. Tested the changes and pushed them to GitHub.

Day 7: Used a loop to build the receipt rows and add up the subtotal. I can now add another item to the list in JavaScript without changing the HTML.

Day 8: Added a form for entering a product, quantity and unit price. The totals update when I add an item. Printing skips the form. Refreshing brings back the sample receipt.

Run the form and total checks with `node receipt.test.js`.
