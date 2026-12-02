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
