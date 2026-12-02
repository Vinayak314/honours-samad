import 'package:flutter/material.dart';

class Product {
  final String name;
  Product(this.name);
}

void main() => runApp(const MaterialApp(home: ListScreen()));

class ListScreen extends StatelessWidget {
  const ListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Screen 1')),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            final p = Product('Laptop');
            Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => DetailScreen(product: p)),
            );
          },
          child: const Text('Open detail'),
        ),
      ),
    );
  }
}

class DetailScreen extends StatelessWidget {
  final Product product;

  const DetailScreen({super.key, required this.product});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(product.name)),
      body: Center(child: Text('Details of ${product.name}')),
    );
  }
}
