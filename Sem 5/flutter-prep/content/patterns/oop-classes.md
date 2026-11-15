title: Class, constructors and toString()
module: 1
exam: Set A Q3 (Exercise, WorkoutSession)
parsons: yes

# When

Every Q3 starts with "create a class with properties… implement a named constructor… override `toString()`". This is pure Dart – no widgets – so you can run it in DartPad too.

# Code

```dart
class Exercise {
  final String name;
  final int sets;

  Exercise({required this.name, required this.sets});

  Exercise.warmup(String name) : this(name: name, sets: 1);

  @override
  String toString() => '$name x$sets';
}

void main() {
  final a = Exercise(name: 'Squat', sets: 4);
  final b = Exercise.warmup('Jog');
  print(a);
  print(b);
}
```

# Explain

- `Exercise({required this.name, required this.sets})` – the **constructor** with named parameters. `this.name` assigns the argument straight to the field (no body needed).
- `Exercise.warmup(String name) : this(name: name, sets: 1)` – a **named constructor** that **redirects** to the main one after the `:`.
- `@override String toString()` replaces `Object.toString()`. `print(a)` and `'$a'` call it automatically.
- Use `final` for fields that never change; omit it (e.g. `bool completed`) for fields you will mutate.
