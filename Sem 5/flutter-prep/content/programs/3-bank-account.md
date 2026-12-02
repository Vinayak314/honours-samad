title: Bank Account Transaction System
file: bank_account.dart
topics: class, constructor, encapsulation, getter/setter, methods, switch-case

# Question

Create a Dart program for a Bank Account Management System. Create a class **BankAccount** containing **accountNumber**, **accountHolderName** and **balance**. The program should:

- Use a constructor to initialize account details.
- Use encapsulation by making balance private.
- Provide a getter and setter for balance.
- Create methods `deposit()`, `withdraw()` and `displayAccountInfo()`.
- Not allow withdrawal when sufficient balance is unavailable.
- Categorize the account based on balance: below 10000 → Basic, 10000–50000 → Silver, 50001–100000 → Gold, above 100000 → Premium.
- Use switch-case to display a message for each category.
- Demonstrate the program using an object of BankAccount.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Constructor | `BankAccount(this.accountNumber, this.accountHolderName, this._balance);` |
| Private balance (encapsulation) | `double _balance;` – a leading `_` makes a member private |
| Getter / setter | `double get balance => _balance;` and `set balance(double amount) { ... }` |
| Block withdrawal | `withdraw()` returns early with a message if `amount > _balance` |
| Category | `getCategory()` uses if-else on the balance ranges |
| switch-case message | `switch (category)` inside `displayAccountInfo()` |
| Object demo | `BankAccount acc = BankAccount(1001, 'Riya Sharma', 8000);` in `main()` |

- Dart has no `private` keyword. `_` makes a name private to its **file (library)**, so outside code can only use the `balance` getter/setter. (Inside the same file `_balance` is still visible – mention this if asked.)
- The setter is the place to add validation; here it refuses a negative balance.
- The getter/setter are used like a normal variable: `acc.balance = 150000;` and `print(acc.balance);`.

# Code

```dart
// Bank Account Transaction System

class BankAccount {
  int accountNumber;
  String accountHolderName;
  double _balance; // private: the _ makes it private to this file (library)

  // Constructor to initialise account details
  BankAccount(this.accountNumber, this.accountHolderName, this._balance);

  // Getter for balance
  double get balance => _balance;

  // Setter for balance (does not allow a negative value)
  set balance(double amount) {
    if (amount < 0) {
      print('Balance cannot be negative.');
    } else {
      _balance = amount;
    }
  }

  void deposit(double amount) {
    if (amount <= 0) {
      print('Deposit amount must be positive.');
      return;
    }
    _balance += amount;
    print('Deposited Rs. $amount. New balance: Rs. $_balance');
  }

  void withdraw(double amount) {
    if (amount > _balance) {
      print('Withdrawal of Rs. $amount failed: insufficient balance.');
      return;
    }
    _balance -= amount;
    print('Withdrew Rs. $amount. New balance: Rs. $_balance');
  }

  // Category based on balance
  String getCategory() {
    if (_balance < 10000) {
      return 'Basic';
    } else if (_balance <= 50000) {
      return 'Silver';
    } else if (_balance <= 100000) {
      return 'Gold';
    } else {
      return 'Premium';
    }
  }

  void displayAccountInfo() {
    String category = getCategory();
    print('---------- ACCOUNT INFO ----------');
    print('Account No  : $accountNumber');
    print('Holder Name : $accountHolderName');
    print('Balance     : Rs. $_balance');
    print('Category    : $category');

    // Message for each category using switch-case
    switch (category) {
      case 'Basic':
        print('Message     : Keep saving to reach Silver.');
        break;
      case 'Silver':
        print('Message     : You get free SMS alerts.');
        break;
      case 'Gold':
        print('Message     : You get a free debit card upgrade.');
        break;
      case 'Premium':
        print('Message     : You get a personal relationship manager.');
        break;
    }
    print('----------------------------------');
  }
}

void main() {
  // Object of BankAccount
  BankAccount acc = BankAccount(1001, 'Riya Sharma', 8000);
  acc.displayAccountInfo();

  acc.deposit(45000);    // 53000 -> Gold
  acc.withdraw(70000);   // not allowed
  acc.withdraw(3000);    // 50000 -> Silver
  acc.displayAccountInfo();

  // Using the setter and getter
  acc.balance = 150000;
  print('Balance via getter: Rs. ${acc.balance}');
  acc.displayAccountInfo();
}
```

# Output

```text
---------- ACCOUNT INFO ----------
Account No  : 1001
Holder Name : Riya Sharma
Balance     : Rs. 8000.0
Category    : Basic
Message     : Keep saving to reach Silver.
----------------------------------
Deposited Rs. 45000.0. New balance: Rs. 53000.0
Withdrawal of Rs. 70000.0 failed: insufficient balance.
Withdrew Rs. 3000.0. New balance: Rs. 50000.0
---------- ACCOUNT INFO ----------
Account No  : 1001
Holder Name : Riya Sharma
Balance     : Rs. 50000.0
Category    : Silver
Message     : You get free SMS alerts.
----------------------------------
Balance via getter: Rs. 150000.0
---------- ACCOUNT INFO ----------
Account No  : 1001
Holder Name : Riya Sharma
Balance     : Rs. 150000.0
Category    : Premium
Message     : You get a personal relationship manager.
----------------------------------
```
