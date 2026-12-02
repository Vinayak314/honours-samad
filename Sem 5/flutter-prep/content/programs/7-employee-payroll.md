title: Employee Payroll System
file: employee_payroll.dart
topics: abstract class, abstract method, inheritance, super, method overriding, polymorphism, getter/setter

# Question

Write a Dart program for an Employee Payroll System.

1. Create an **abstract class Employee** with `id`, `name` and a private `baseSalary`, with a getter and a setter (salary must be positive).
2. Declare an abstract method `calculateSalary()`.
3. Create subclasses:
   - **Manager** – base salary + 20% HRA + bonus
   - **Developer** – base salary + 10% HRA + Rs. 500 per overtime hour
   - **Intern** – fixed stipend only
4. Store all employees in one list, display each employee's salary and the total payroll.
5. Change an employee's salary using the setter.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Abstract class | `abstract class Employee` – you cannot write `Employee(...)` directly |
| Abstract method | `double calculateSalary();` – no body, ends with `;` |
| Private salary + getter/setter | `_baseSalary`, `get baseSalary`, `set baseSalary` |
| Subclasses + parent constructor | `class Manager extends Employee` … `: super(id, name, baseSalary)` |
| Each salary rule | each subclass `@override`s `calculateSalary()` |
| Polymorphism | `List<Employee> staff` holds a Manager, Developer and Intern; `e.display()` runs the right formula |

- `role` is an **abstract getter** (`String get role;`) – subclasses must provide it, just like an abstract method.
- Subclasses read the salary through the `baseSalary` getter; the private `_baseSalary` stays in the parent.
- If a subclass forgets to override `calculateSalary()`, Dart gives a compile error – that is the point of an abstract method.

# Code

```dart
// Employee Payroll System (abstract class, inheritance, polymorphism)

abstract class Employee {
  int id;
  String name;
  double _baseSalary; // private

  Employee(this.id, this.name, this._baseSalary);

  double get baseSalary => _baseSalary;

  set baseSalary(double value) {
    if (value <= 0) {
      print('Error: salary must be positive.');
    } else {
      _baseSalary = value;
    }
  }

  // Abstract method: no body, every subclass MUST implement it
  double calculateSalary();

  String get role;

  void display() {
    print('$id  ${name.padRight(8)} ${role.padRight(10)} Rs. ${calculateSalary().toStringAsFixed(2)}');
  }
}

// Manager: base + 20% HRA + fixed bonus
class Manager extends Employee {
  double bonus;

  Manager(int id, String name, double baseSalary, this.bonus) : super(id, name, baseSalary);

  @override
  String get role => 'Manager';

  @override
  double calculateSalary() => baseSalary + baseSalary * 0.20 + bonus;
}

// Developer: base + 10% HRA + overtime pay
class Developer extends Employee {
  int overtimeHours;

  Developer(int id, String name, double baseSalary, this.overtimeHours) : super(id, name, baseSalary);

  @override
  String get role => 'Developer';

  @override
  double calculateSalary() => baseSalary + baseSalary * 0.10 + overtimeHours * 500;
}

// Intern: fixed stipend only
class Intern extends Employee {
  Intern(int id, String name, double stipend) : super(id, name, stipend);

  @override
  String get role => 'Intern';

  @override
  double calculateSalary() => baseSalary;
}

void main() {
  // One list of the parent type holding different child objects
  List<Employee> staff = [
    Manager(1, 'Neha', 80000, 15000),
    Developer(2, 'Arjun', 60000, 10),
    Intern(3, 'Sara', 15000),
  ];

  print('ID Name     Role       Salary');
  double total = 0;
  for (Employee e in staff) {
    e.display(); // polymorphism: each object runs its own calculateSalary()
    total += e.calculateSalary();
  }
  print('Total payroll: Rs. ${total.toStringAsFixed(2)}');

  print('\n-- Raise for the intern using the setter --');
  staff[2].baseSalary = -100; // rejected
  staff[2].baseSalary = 20000;
  staff[2].display();
}
```

# Output

```text
ID Name     Role       Salary
1  Neha     Manager    Rs. 111000.00
2  Arjun    Developer  Rs. 71000.00
3  Sara     Intern     Rs. 15000.00
Total payroll: Rs. 197000.00

-- Raise for the intern using the setter --
Error: salary must be positive.
3  Sara     Intern     Rs. 20000.00
```
