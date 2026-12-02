import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: SheetPage()));

class SheetPage extends StatelessWidget {
  const SheetPage({super.key});

  void _open(BuildContext context) {
    showModalBottomSheet(
      context: context,
      builder: (ctx) {
        return Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.headphones, size: 80),
              const Text('Headphones', style: TextStyle(fontSize: 24)),
              const Text('₹1999'),
              const SizedBox(height: 12),
              ElevatedButton(
                onPressed: () => Navigator.pop(ctx),
                child: const Text('Add to Cart'),
              ),
            ],
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Bottom sheet')),
      body: Center(
        child: GestureDetector(
          onLongPress: () => _open(context),
          child: const Card(
            child: Padding(
              padding: EdgeInsets.all(32),
              child: Text('Long-press me'),
            ),
          ),
        ),
      ),
    );
  }
}
