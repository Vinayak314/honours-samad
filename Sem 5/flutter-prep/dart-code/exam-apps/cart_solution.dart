// STEP 0: Imports and entry point
import 'package:flutter/material.dart';

void main() => runApp(const ShopApp());

class ShopApp extends StatelessWidget {
  const ShopApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: ShoppingScreen());
  }
}

// STEP 1: Product model and sample data
class Product {
  final String name;
  final double price;
  final String description;
  final IconData icon; // stands in for a product picture

  const Product(this.name, this.price, this.description, this.icon);
}

const products = [
  Product('Headphones', 1999, 'Over-ear wireless headphones.', Icons.headphones),
  Product('Smart Watch', 4999, 'Tracks steps, sleep and heart rate.', Icons.watch),
  Product('Keyboard', 1499, 'Mechanical keyboard with RGB.', Icons.keyboard),
  Product('Camera', 24999, 'Mirrorless camera, 24 MP.', Icons.camera_alt),
  Product('Speaker', 2999, 'Portable Bluetooth speaker.', Icons.speaker),
  Product('Mouse', 799, 'Ergonomic wireless mouse.', Icons.mouse),
];

// STEP 2: State - the cart count
class ShoppingScreen extends StatefulWidget {
  const ShoppingScreen({super.key});

  @override
  State<ShoppingScreen> createState() => _ShoppingScreenState();
}

class _ShoppingScreenState extends State<ShoppingScreen> {
  int _cartCount = 0;

  void _addToCart() {
    setState(() {
      _cartCount++;
    });
  }

  // STEP 3: Long-press details in a modal bottom sheet
  void _showDetails(Product p) {
    showModalBottomSheet(
      context: context,
      builder: (ctx) {
        return Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(p.icon, size: 80),
              Text(p.name, style: const TextStyle(fontSize: 24)),
              Text('₹${p.price.toStringAsFixed(0)}'),
              const SizedBox(height: 8),
              Text(p.description),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: () {
                  _addToCart();
                  Navigator.pop(ctx); // close the sheet
                },
                child: const Text('Add to Cart'),
              ),
            ],
          ),
        );
      },
    );
  }

  // STEP 4: The main UI
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Shopping Cart'),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 16),
            child: Badge(
              label: Text('$_cartCount'),
              child: const Icon(Icons.shopping_cart),
            ),
          ),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.all(12),
              itemCount: products.length,
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                crossAxisSpacing: 12,
                mainAxisSpacing: 12,
                childAspectRatio: 0.85,
              ),
              itemBuilder: (context, i) {
                final p = products[i];
                return GestureDetector(
                  onLongPress: () => _showDetails(p),
                  child: Card(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(p.icon, size: 48),
                        Text(p.name),
                        Text('₹${p.price.toStringAsFixed(0)}'),
                        ElevatedButton(
                          onPressed: _addToCart,
                          child: const Text('Add to Cart'),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                Expanded(
                  child: ElevatedButton(
                    onPressed: () {
                      debugPrint('Checkout with $_cartCount items');
                    },
                    child: const Text('Checkout'),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: OutlinedButton(
                    onPressed: () {
                      setState(() {
                        _cartCount = 0;
                      });
                    },
                    child: const Text('Clear Cart'),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
