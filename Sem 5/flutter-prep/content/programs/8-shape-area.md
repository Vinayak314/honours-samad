title: Shape Area Calculator
file: shape_area.dart
topics: interface (implements), abstract class, abstract getters, inheritance, polymorphism

# Question

Write a Dart program to calculate the area and perimeter of different shapes.

1. Create an interface **Printable** with a method `printDetails()`.
2. Create an abstract class **Shape** that implements Printable and declares abstract getters `area` and `perimeter`.
3. Create classes **Circle** (radius), **Rectangle** (length, width) and **Triangle** (three sides) that extend Shape.
4. Calculate the area and perimeter of each shape using getters.
5. Display the details of every shape and find the shape with the largest area.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Interface | `abstract class Printable { void printDetails(); }` |
| `implements` | `abstract class Shape implements Printable` – so Shape must write `printDetails()` |
| Abstract getters | `double get area;` and `double get perimeter;` in Shape |
| Subclasses | `Circle`, `Rectangle`, `Triangle` each `extends Shape` and `@override` both getters |
| Largest area | loop keeps `largest` and replaces it when `s.area > largest.area` |

Formulas used:

- Circle: area = π r², perimeter = 2 π r
- Rectangle: area = l × w, perimeter = 2 (l + w)
- Triangle (Heron's formula): s = (a + b + c) / 2, area = √(s (s−a)(s−b)(s−c))

- Dart has no `interface` keyword: **any class can be used as an interface** with `implements`. Then every method must be written again by the implementing class.
- `extends` = inherit code (one parent only). `implements` = promise to provide the methods (many interfaces allowed).
- `import 'dart:math';` gives `pi` and `sqrt()`.

# Code

```dart
// Shape Area Calculator (abstract class + interface + getters)

import 'dart:math'; // for sqrt() and pi

// Used as an interface: a class that "implements" it must write printDetails()
abstract class Printable {
  void printDetails();
}

abstract class Shape implements Printable {
  String name;

  Shape(this.name);

  // Abstract getters: each shape gives its own formula
  double get area;
  double get perimeter;

  @override
  void printDetails() {
    print('${name.padRight(10)} Area: ${area.toStringAsFixed(2).padLeft(7)}   '
        'Perimeter: ${perimeter.toStringAsFixed(2)}');
  }
}

class Circle extends Shape {
  double radius;
  Circle(this.radius) : super('Circle');

  @override
  double get area => pi * radius * radius;

  @override
  double get perimeter => 2 * pi * radius;
}

class Rectangle extends Shape {
  double length, width;
  Rectangle(this.length, this.width) : super('Rectangle');

  @override
  double get area => length * width;

  @override
  double get perimeter => 2 * (length + width);
}

class Triangle extends Shape {
  double a, b, c; // three sides
  Triangle(this.a, this.b, this.c) : super('Triangle');

  @override
  double get perimeter => a + b + c;

  // Heron's formula: s = half the perimeter
  @override
  double get area {
    double s = perimeter / 2;
    return sqrt(s * (s - a) * (s - b) * (s - c));
  }
}

void main() {
  List<Shape> shapes = [Circle(7), Rectangle(10, 4), Triangle(3, 4, 5)];

  Shape largest = shapes[0];
  for (Shape s in shapes) {
    s.printDetails();
    if (s.area > largest.area) largest = s;
  }
  print('Largest shape: ${largest.name}');
}
```

# Output

```text
Circle     Area:  153.94   Perimeter: 43.98
Rectangle  Area:   40.00   Perimeter: 28.00
Triangle   Area:    6.00   Perimeter: 12.00
Largest shape: Circle
```
