title: Navigator.push and passing data by constructor
module: 3
exam: Set A and Set B Q3 (Screen 1 → Screen 2)
parsons: yes

# When

"Navigate to Screen 2, passing the object." The detail screen is **Stateless** and receives the object through its constructor.

# Code

```dart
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
```

# Explain

- `Navigator.push(context, MaterialPageRoute(builder: (_) => Screen2(obj)))` pushes a new page on the stack; the back arrow appears automatically.
- Data goes **in through the constructor**: a `final` field + `required this.product`.
- `Navigator.pop(context)` returns to the previous screen (optionally with a result: `pop(context, value)`).
