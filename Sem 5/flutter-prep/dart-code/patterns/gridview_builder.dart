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
