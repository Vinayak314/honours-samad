title: Student Marks Manager (getters & setters)
file: student_marks.dart
topics: encapsulation, private fields, getter, setter, validation, computed getter, toString

# Question

Create a class **Student** with `rollNo`, `name` and `marks`. The program should:

- Make `name` and `marks` private.
- Provide a getter and setter for each private field.
- In the setters, reject an empty name and marks outside 0–100 with an error message.
- Provide read-only getters `grade` (A+ / A / B / C / F) and `isPassed` (marks ≥ 40).
- Override `toString()` to print the student's details.
- Create two students, update them through the setters (including invalid values) and print them.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Private fields | `String _name;` and `int _marks;` |
| Getter | `int get marks => _marks;` – used like a variable: `s2.marks` |
| Setter with validation | `set marks(int value)` prints an error if the value is below 0 or above 100 |
| Validation also at creation | the constructor body calls `this.name = name;` and `this.marks = marks;`, so the setters run |
| Read-only (computed) getters | `grade` and `isPassed` have no setter and no variable behind them |
| `toString()` | `print(s1)` automatically calls the overridden `toString()` |

- Getter syntax: `ReturnType get name => value;` – **no brackets** after the name.
- Setter syntax: `set name(Type value) { ... }` – exactly **one** parameter, no return type.
- A setter is called with `=`: `s2.marks = 58;` (not `s2.setMarks(58)`).
- The fields are first set to `''` and `0` in the initializer list so they are never null, then the setters fill in the real values.

# Code

```dart
// Student Marks Manager (getters and setters with validation)

class Student {
  int rollNo;
  String _name;
  int _marks;

  // Constructor: values go through the setters, so they are validated too
  Student(this.rollNo, String name, int marks)
      : _name = '',
        _marks = 0 {
    this.name = name;
    this.marks = marks;
  }

  // Getter and setter for name
  String get name => _name;

  set name(String value) {
    if (value.trim().isEmpty) {
      print('Error: name cannot be empty.');
    } else {
      _name = value;
    }
  }

  // Getter and setter for marks (only 0 to 100 allowed)
  int get marks => _marks;

  set marks(int value) {
    if (value < 0 || value > 100) {
      print('Error: marks must be between 0 and 100 (got $value).');
    } else {
      _marks = value;
    }
  }

  // Computed (read-only) getters: no variable behind them
  String get grade {
    if (_marks >= 90) return 'A+';
    if (_marks >= 75) return 'A';
    if (_marks >= 60) return 'B';
    if (_marks >= 40) return 'C';
    return 'F';
  }

  bool get isPassed => _marks >= 40;

  @override
  String toString() =>
      'Roll $rollNo | $_name | Marks: $_marks | Grade: $grade | ${isPassed ? 'Pass' : 'Fail'}';
}

void main() {
  Student s1 = Student(1, 'Anika', 86);
  Student s2 = Student(2, 'Yash', 35);
  print(s1);
  print(s2);

  print('\n-- Updating using setters --');
  s2.marks = 120; // rejected by the setter
  s2.marks = 58;  // accepted
  s1.name = '';   // rejected by the setter
  print(s1);
  print(s2);

  print('\n-- Reading using getters --');
  print('${s2.name} has grade ${s2.grade}, passed: ${s2.isPassed}');
}
```

# Output

```text
Roll 1 | Anika | Marks: 86 | Grade: A | Pass
Roll 2 | Yash | Marks: 35 | Grade: F | Fail

-- Updating using setters --
Error: marks must be between 0 and 100 (got 120).
Error: name cannot be empty.
Roll 1 | Anika | Marks: 86 | Grade: A | Pass
Roll 2 | Yash | Marks: 58 | Grade: C | Pass

-- Reading using getters --
Yash has grade C, passed: true
```
