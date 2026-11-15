title: StatefulWidget + setState
module: 3
exam: Every Q3 (Screen 1)
parsons: yes

# When

Any screen whose UI changes: counters, toggles, lists you add to.

# Code

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: CounterPage()));

class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Counter')),
      body: Center(child: Text('$_count', style: const TextStyle(fontSize: 48))),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          setState(() {
            _count++;
          });
        },
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

# Explain

- A stateful screen is **two classes**: the widget (immutable) and its `State` (mutable). `createState()` links them.
- Variables that change live in the **State** class, prefixed `_` (private).
- `setState(() { ... })` changes the variable **and** tells Flutter to call `build()` again. Changing `_count++` without `setState` updates the variable but not the screen.
