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
