title: GridView.builder
module: 3
exam: Shopping Cart (Set B mid-sem)
parsons: no

# When

Product grids, photo galleries.

# Code

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: GridPage()));

class GridPage extends StatelessWidget {
  const GridPage({super.key});

  @override
  Widget build(BuildContext context) {
    final items = List.generate(8, (i) => 'Product ${i + 1}');
    return Scaffold(
      appBar: AppBar(title: const Text('Products')),
      body: GridView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: items.length,
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
          crossAxisSpacing: 12,
          mainAxisSpacing: 12,
        ),
        itemBuilder: (context, i) {
          return Card(
            child: Center(child: Text(items[i])),
          );
        },
      ),
    );
  }
}
```

# Explain

- Same builder idea as `ListView.builder`, plus a **`gridDelegate`** that decides the columns.
- `SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2)` = exactly 2 columns. The alternative `...WithMaxCrossAxisExtent` picks columns from a max tile width.
- `childAspectRatio` (width / height) changes how tall each cell is – increase height if content overflows.
- `GridView.count(crossAxisCount: 2, children: [...])` is the short non-builder form for a few fixed items.
