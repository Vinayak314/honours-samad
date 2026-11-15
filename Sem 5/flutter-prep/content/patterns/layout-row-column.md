title: Row, Column, Expanded, Card, Wrap
module: 3
exam: Every Q3 (layout marks), Cart (Row of Expanded buttons)
parsons: no

# When

Whenever a question says "use a Row / Column / Container / Card / Wrap".

# Code

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: LayoutPage()));

class LayoutPage extends StatelessWidget {
  const LayoutPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Layouts')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [Icon(Icons.timer), SizedBox(width: 8), Icon(Icons.star)],
            ),
            const SizedBox(height: 12),
            Card(
              child: Container(
                width: double.infinity,
                padding: const EdgeInsets.all(16),
                child: const Text('A Card with a Container inside'),
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(child: ElevatedButton(onPressed: () {}, child: const Text('One'))),
                const SizedBox(width: 12),
                Expanded(child: OutlinedButton(onPressed: () {}, child: const Text('Two'))),
              ],
            ),
            const SizedBox(height: 12),
            const Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [Chip(label: Text('Tip 1')), Chip(label: Text('Tip 2')), Chip(label: Text('Tip 3'))],
            ),
          ],
        ),
      ),
    );
  }
}
```

# Explain

- **Row** = horizontal, **Column** = vertical. Main axis: Row→horizontal, Column→vertical. `mainAxisAlignment` spreads along it, `crossAxisAlignment` aligns across it.
- **Expanded** inside a Row/Column makes a child take the remaining space; two Expanded children share it equally (flex 1 each).
- **Container** = box with `padding`, `margin`, `color`/`decoration`, `width`/`height`. **Card** = Material card with elevation.
- **SizedBox** = fixed gap or fixed size. **Wrap** = like Row but wraps to the next line.
- **Stack** = overlap children (e.g. a badge on an icon).
