import 'package:flutter/material.dart';

void main() => runApp(const ShopApp());

class ShopApp extends StatelessWidget {
  const ShopApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: ShoppingScreen());
  }
}

// TODO: class Product { name, price, description, icon }  +  a list of 4-6 sample products

class ShoppingScreen extends StatefulWidget {
  const ShoppingScreen({super.key});

  @override
  State<ShoppingScreen> createState() => _ShoppingScreenState();
}

class _ShoppingScreenState extends State<ShoppingScreen> {
  // TODO: int _cartCount and a method that increments it with setState

  // TODO: _showDetails(Product p) -> showModalBottomSheet with icon/image, name, price,
  //       description and an 'Add to Cart' button (add, then Navigator.pop)

  @override
  Widget build(BuildContext context) {
    // TODO: Scaffold
    //   appBar: title 'Shopping Cart' + cart icon showing the count (Badge)
    //   body: Column [
    //     Expanded(GridView.builder(2 columns)): each product card = image/icon, name, price,
    //          'Add to Cart' ElevatedButton; GestureDetector onLongPress -> _showDetails
    //     Row [ Expanded(Checkout button -> print), Expanded(Clear Cart button -> count = 0) ]
    //   ]
    return const Scaffold();
  }
}
