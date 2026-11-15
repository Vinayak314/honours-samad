title: Provider + ChangeNotifier
module: 5
exam: Set B Q1(v), Syllabus 5.1
parsons: no

# When

"Introducing the Provider package, using a Provider and a ChangeNotifier to manage state." Needs `provider` in `pubspec.yaml`.

# Code

```dart
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

class Counter extends ChangeNotifier {
  int _value = 0;
  int get value => _value;

  void increment() {
    _value++;
    notifyListeners();
  }
}

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => Counter(),
      child: const MaterialApp(home: CounterPage()),
    ),
  );
}

class CounterPage extends StatelessWidget {
  const CounterPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Provider counter')),
      body: Center(
        child: Consumer<Counter>(
          builder: (context, counter, child) {
            return Text('${counter.value}', style: const TextStyle(fontSize: 48));
          },
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => context.read<Counter>().increment(),
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

# Explain

- **Model**: a class that `extends ChangeNotifier`, holds the data and calls **`notifyListeners()`** after every change.
- **`ChangeNotifierProvider(create: …)`** is placed **above** the widgets that need it (here, above `MaterialApp`) so the whole app can reach one shared instance.
- **Read + rebuild**: `Consumer<Counter>` or `context.watch<Counter>()` rebuilds when the model notifies.
- **Call without rebuilding**: `context.read<Counter>().increment()` – use inside callbacks like `onPressed`.
- The page can now be a **StatelessWidget** – the state lives in the model, not in the widget.
