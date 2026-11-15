title: Scaffold, AppBar, FAB and SnackBar
module: 3
exam: Set A Q1(ii), Weather app, Cart app
parsons: yes

# When

Any screen. Remember the five named slots: `appBar`, `body`, `drawer`, `floatingActionButton`, `bottomNavigationBar`.

# Code

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: HomePage()));

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: const Center(child: Text('Hello Flutter')),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('FAB pressed')),
          );
        },
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

# Explain

- `Scaffold` is the Material page skeleton; it is the **root widget of almost every screen**.
- `FloatingActionButton(onPressed, child)` – the circular main-action button, bottom-right by default.
- A `SnackBar` is shown through `ScaffoldMessenger.of(context).showSnackBar(...)`.
- `const` in front of widgets that never change makes the app slightly faster; it is optional in the exam but good style.
