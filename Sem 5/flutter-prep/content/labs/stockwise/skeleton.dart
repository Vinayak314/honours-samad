import 'package:flutter/material.dart';

void main() => runApp(const StockWiseApp());

class StockWiseApp extends StatelessWidget {
  const StockWiseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: InventoryEntryScreen());
  }
}

// ---------- DART OOP ----------
// TODO: abstract class Item { String id; String name; int quantity }
// TODO: class Consumable extends Item { DateTime expiryDate }  + override toString()
//       (name, quantity and a clearly formatted expiry date)
// TODO: class Durable extends Item { int warrantyMonths }

// ---------- SCREEN 1 (Stateful) ----------
class InventoryEntryScreen extends StatefulWidget {
  const InventoryEntryScreen({super.key});

  @override
  State<InventoryEntryScreen> createState() => _InventoryEntryScreenState();
}

class _InventoryEntryScreenState extends State<InventoryEntryScreen> {
  // TODO: GlobalKey<FormState>, controllers (name, qty, expiry, warranty), bool _isConsumable

  // TODO: _submit(): validate; build Consumable or Durable depending on _isConsumable;
  //       Navigator.push to DetailScreen(item: item)

  @override
  Widget build(BuildContext context) {
    // TODO: Scaffold
    //   - drawer: Drawer with ListTile 'Help/Tips' (navigates) + ListTile 'Export Data' (static)
    //   - body: Form(
    //       name: required, min 3 chars
    //       quantity: integer > 0
    //       SwitchListTile 'Is Consumable?'  -> setState
    //       if consumable: expiry TextFormField (validate date) else: warranty months TextFormField
    //       ElevatedButton -> _submit )
    return const Scaffold();
  }
}

// ---------- SCREEN 2 (Stateless) ----------
// TODO: DetailScreen(item) - Column with Card/Container; show Consumable's toString()

// ---------- SCREEN 3 (Stateless) ----------
// TODO: HelpTipsScreen - Wrap (or GridView) of several static Text widgets
