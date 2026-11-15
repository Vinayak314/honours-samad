title: ListView.builder (inside a Column)
module: 3
exam: Set A Q3, Weather app (horizontal)
parsons: no

# When

A list built from a data list. In both end-sem papers the list sits **inside a Column**, which requires `Expanded`.

# Code

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: ListPage()));

class ListPage extends StatelessWidget {
  const ListPage({super.key});

  @override
  Widget build(BuildContext context) {
    final names = ['Squat', 'Bench press', 'Deadlift', 'Row'];
    return Scaffold(
      appBar: AppBar(title: const Text('Exercises')),
      body: Column(
        children: [
          const Padding(
            padding: EdgeInsets.all(12),
            child: Text('Today'),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: names.length,
              itemBuilder: (context, index) {
                return ListTile(
                  leading: CircleAvatar(child: Text('${index + 1}')),
                  title: Text(names[index]),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
```

# Explain

- `ListView.builder` creates items **lazily** (only the visible ones) – good for long lists. You give it `itemCount` and an `itemBuilder(context, index)`.
- A `ListView` has unbounded height, a `Column` gives its children unbounded height → **overflow error** unless the list is wrapped in `Expanded` (or `SizedBox(height: …)`).
- Horizontal list: add `scrollDirection: Axis.horizontal` and give it a fixed height.
