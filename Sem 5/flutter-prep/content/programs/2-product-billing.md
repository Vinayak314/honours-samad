title: Product Billing System
file: product_billing.dart
topics: functions, arrow function, named parameters, if-else, switch-case

# Question

Write a Dart program to create a simple Product Billing System. Take **productId**, **productName**, **price** and **quantity**. The program should:

- Calculate total price using a function.
- Apply discounts according to the total amount: below 5000 → no discount, 5000–9999 → 10%, 10000–19999 → 15%, 20000 and above → 20%.
- Use a shorthand function to calculate the discount.
- Use a named parameter for discount calculation.
- Calculate the final payable amount.
- Use switch-case to display an appropriate message based on the discount category.
- Print the complete bill.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Total price using a function | `calculateTotal(price, quantity)` returns `price * quantity` for each product |
| Discount slabs | `getDiscountPercent(total)` returns 0, 10, 15 or 20 using if-else |
| Shorthand + named parameters for discount | `calculateDiscount({required double total, required int percent}) => total * percent / 100;` |
| Final payable amount | `payable = grandTotal - discount` |
| switch-case message | `switch (percent)` with `case 20`, `case 15`, `case 10` and `default` |

- `required` makes a named parameter compulsory, so the call must be `calculateDiscount(total: ..., percent: ...)`.
- Check the **largest** slab first (`>= 20000`), otherwise a 25000 bill would wrongly stop at the 10% check.
- `padRight` / `padLeft` only line up the columns of the bill; they are optional.
- In Dart 3, `break` in a switch is optional (cases never fall through), but writing it is not wrong.

# Code

```dart
// Product Billing System

// Total price of one product line (normal function)
double calculateTotal(double price, int quantity) {
  return price * quantity;
}

// Discount percentage according to the total amount
int getDiscountPercent(double total) {
  if (total >= 20000) {
    return 20;
  } else if (total >= 10000) {
    return 15;
  } else if (total >= 5000) {
    return 10;
  } else {
    return 0;
  }
}

// Shorthand (arrow) function with NAMED parameters to calculate the discount
double calculateDiscount({required double total, required int percent}) =>
    total * percent / 100;

void main() {
  // Products in the bill
  List<Map<String, dynamic>> products = [
    {'productId': 101, 'productName': 'Keyboard', 'price': 1500.0, 'quantity': 2},
    {'productId': 102, 'productName': 'Mouse', 'price': 800.0, 'quantity': 3},
    {'productId': 103, 'productName': 'Monitor', 'price': 9000.0, 'quantity': 1},
  ];

  print('=============== BILL ===============');
  print('ID   Product      Price   Qty   Total');

  double grandTotal = 0;

  for (var p in products) {
    double total = calculateTotal(p['price'], p['quantity']);
    grandTotal += total;
    print('${p['productId']}  ${p['productName'].toString().padRight(10)} '
        '${p['price'].toString().padLeft(7)}  ${p['quantity'].toString().padLeft(3)}  '
        '${total.toString().padLeft(7)}');
  }

  int percent = getDiscountPercent(grandTotal);
  double discount = calculateDiscount(total: grandTotal, percent: percent); // named arguments
  double payable = grandTotal - discount;

  print('------------------------------------');
  print('Total Amount    : Rs. $grandTotal');
  print('Discount ($percent%)  : Rs. $discount');
  print('Payable Amount  : Rs. $payable');
  print('------------------------------------');

  // Message based on the discount category
  switch (percent) {
    case 20:
      print('Platinum offer! You saved 20%.');
      break;
    case 15:
      print('Gold offer! You saved 15%.');
      break;
    case 10:
      print('Silver offer! You saved 10%.');
      break;
    default:
      print('No discount. Shop for Rs. 5000 or more to get 10% off.');
  }
}
```

# Output

```text
=============== BILL ===============
ID   Product      Price   Qty   Total
101  Keyboard    1500.0    2   3000.0
102  Mouse        800.0    3   2400.0
103  Monitor     9000.0    1   9000.0
------------------------------------
Total Amount    : Rs. 14400.0
Discount (15%)  : Rs. 2160.0
Payable Amount  : Rs. 12240.0
------------------------------------
Gold offer! You saved 15%.
```
