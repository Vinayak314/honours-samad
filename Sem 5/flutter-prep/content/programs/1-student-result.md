title: Student Result Analyzer
file: student_result.dart
topics: List<Map>, functions, arrow function, if-else, named parameter, loops

# Question

Write a Dart program to take details of 5 students containing **rollNo**, **name** and **marks**. The program should:

- Store student information using a `List<Map<String, dynamic>>`.
- Calculate the percentage using a function.
- Use a shorthand function for percentage calculation.
- Assign grades using if-else: 90–100 → A+, 75–89 → A, 60–74 → B, 40–59 → C, below 40 → F.
- Determine Pass/Fail.
- Find the student with the highest marks.
- Calculate the average marks of all students.
- Use a named parameter for the passing marks.
- Display complete student results.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| `List<Map<String, dynamic>>` | `students` list in `main()`, one map per student |
| Function + shorthand function for percentage | `calculatePercentage(...) => marks / maxMarks * 100;` (the `=>` arrow is the shorthand) |
| Grades with if-else | `getGrade()` checks from the highest range down |
| Pass/Fail with a named parameter | `getResult(marks, {int passingMarks = 40})`, called as `getResult(marks, passingMarks: 40)` |
| Highest marks | `topper` starts as the first student and is replaced whenever a bigger `marks` is found |
| Average | add every student's marks into `totalMarks`, then divide by `students.length` |

- `{ }` around a parameter makes it **named**; giving it `= 40` makes it optional with a default value.
- A value read from a `Map<String, dynamic>` is `dynamic`, so `int marks = student['marks'];` is allowed.
- `toStringAsFixed(1)` prints a `double` with 1 decimal place.
- Exam data is written directly in the program because DartPad cannot read keyboard input.

# Code

```dart
// Student Result Analyzer

// Function to calculate percentage.
// Written as a shorthand (arrow) function: => returns the value directly.
double calculatePercentage(int marks, int maxMarks) => marks / maxMarks * 100;

// Assign grade using if-else
String getGrade(double percentage) {
  if (percentage >= 90) {
    return 'A+';
  } else if (percentage >= 75) {
    return 'A';
  } else if (percentage >= 60) {
    return 'B';
  } else if (percentage >= 40) {
    return 'C';
  } else {
    return 'F';
  }
}

// Pass / Fail with a NAMED parameter for the passing marks (default 40)
String getResult(int marks, {int passingMarks = 40}) {
  if (marks >= passingMarks) {
    return 'Pass';
  } else {
    return 'Fail';
  }
}

void main() {
  const int maxMarks = 100;

  // Store student information in a List of Maps
  List<Map<String, dynamic>> students = [
    {'rollNo': 1, 'name': 'Aarav', 'marks': 92},
    {'rollNo': 2, 'name': 'Diya', 'marks': 78},
    {'rollNo': 3, 'name': 'Kabir', 'marks': 64},
    {'rollNo': 4, 'name': 'Meera', 'marks': 45},
    {'rollNo': 5, 'name': 'Rohan', 'marks': 32},
  ];

  print('========== STUDENT RESULTS ==========');

  int totalMarks = 0;
  Map<String, dynamic> topper = students[0];

  for (var student in students) {
    int marks = student['marks'];
    double percentage = calculatePercentage(marks, maxMarks);
    String grade = getGrade(percentage);
    String result = getResult(marks, passingMarks: 40); // named argument

    print('Roll No    : ${student['rollNo']}');
    print('Name       : ${student['name']}');
    print('Marks      : $marks / $maxMarks');
    print('Percentage : ${percentage.toStringAsFixed(1)}%');
    print('Grade      : $grade');
    print('Result     : $result');
    print('-------------------------------------');

    totalMarks += marks;

    // Find the student with the highest marks
    if (marks > topper['marks']) {
      topper = student;
    }
  }

  // Average marks of all students
  double average = totalMarks / students.length;

  print('Highest marks : ${topper['name']} (${topper['marks']})');
  print('Average marks : ${average.toStringAsFixed(2)}');
}
```

# Output

```text
========== STUDENT RESULTS ==========
Roll No    : 1
Name       : Aarav
Marks      : 92 / 100
Percentage : 92.0%
Grade      : A+
Result     : Pass
-------------------------------------
Roll No    : 2
Name       : Diya
Marks      : 78 / 100
Percentage : 78.0%
Grade      : A
Result     : Pass
-------------------------------------
Roll No    : 3
Name       : Kabir
Marks      : 64 / 100
Percentage : 64.0%
Grade      : B
Result     : Pass
-------------------------------------
Roll No    : 4
Name       : Meera
Marks      : 45 / 100
Percentage : 45.0%
Grade      : C
Result     : Pass
-------------------------------------
Roll No    : 5
Name       : Rohan
Marks      : 32 / 100
Percentage : 32.0%
Grade      : F
Result     : Fail
-------------------------------------
Highest marks : Aarav (92)
Average marks : 62.20
```
