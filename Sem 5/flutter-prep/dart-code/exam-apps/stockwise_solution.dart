// STEP 0: Imports and entry point
import 'package:flutter/material.dart';

void main() => runApp(const StockWiseApp());

class StockWiseApp extends StatelessWidget {
  const StockWiseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'StockWise',
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: const InventoryEntryScreen(),
    );
  }
}

// STEP 1: Dart OOP - abstract base class and two subclasses
abstract class Item {
  final String id;
  final String name;
  final int quantity;

  Item({required this.id, required this.name, required this.quantity});
}

class Consumable extends Item {
  final DateTime expiryDate;

  Consumable({
    required super.id,
    required super.name,
    required super.quantity,
    required this.expiryDate,
  });

  @override
  String toString() {
    final d = '${expiryDate.day.toString().padLeft(2, '0')}-'
        '${expiryDate.month.toString().padLeft(2, '0')}-${expiryDate.year}';
    return 'Consumable: $name (Qty: $quantity), expires on $d';
  }
}

class Durable extends Item {
  final int warrantyMonths;

  Durable({
    required super.id,
    required super.name,
    required super.quantity,
    required this.warrantyMonths,
  });
}

// STEP 2: Screen 1 - state, controllers and submit logic
class InventoryEntryScreen extends StatefulWidget {
  const InventoryEntryScreen({super.key});

  @override
  State<InventoryEntryScreen> createState() => _InventoryEntryScreenState();
}

class _InventoryEntryScreenState extends State<InventoryEntryScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameCtrl = TextEditingController();
  final _qtyCtrl = TextEditingController();
  final _expiryCtrl = TextEditingController();
  final _warrantyCtrl = TextEditingController();
  bool _isConsumable = true;

  @override
  void dispose() {
    _nameCtrl.dispose();
    _qtyCtrl.dispose();
    _expiryCtrl.dispose();
    _warrantyCtrl.dispose();
    super.dispose();
  }

  void _submit() {
    if (!_formKey.currentState!.validate()) return;

    final id = DateTime.now().millisecondsSinceEpoch.toString();
    final name = _nameCtrl.text.trim();
    final qty = int.parse(_qtyCtrl.text);

    final Item item = _isConsumable
        ? Consumable(
            id: id,
            name: name,
            quantity: qty,
            expiryDate: DateTime.parse(_expiryCtrl.text.trim()),
          )
        : Durable(
            id: id,
            name: name,
            quantity: qty,
            warrantyMonths: int.parse(_warrantyCtrl.text),
          );

    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => DetailScreen(item: item)),
    );
  }

  // STEP 3: Screen 1 - the UI (Form, Switch, conditional fields, Drawer)
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Add Product')),
      drawer: Drawer(
        child: ListView(
          children: [
            const DrawerHeader(
              child: Text('StockWise', style: TextStyle(fontSize: 26)),
            ),
            ListTile(
              leading: const Icon(Icons.lightbulb),
              title: const Text('Help/Tips'),
              onTap: () {
                Navigator.pop(context);
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const HelpTipsScreen()),
                );
              },
            ),
            const ListTile(
              leading: Icon(Icons.download),
              title: Text('Export Data'), // static option
            ),
          ],
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              TextFormField(
                controller: _nameCtrl,
                decoration: const InputDecoration(labelText: 'Product Name'),
                validator: (v) {
                  if (v == null || v.trim().isEmpty) return 'Name is required';
                  if (v.trim().length < 3) return 'Minimum 3 characters';
                  return null;
                },
              ),
              TextFormField(
                controller: _qtyCtrl,
                keyboardType: TextInputType.number,
                decoration: const InputDecoration(labelText: 'Quantity'),
                validator: (v) {
                  final n = int.tryParse(v ?? '');
                  if (n == null || n <= 0) return 'Enter an integer greater than 0';
                  return null;
                },
              ),
              SwitchListTile(
                title: const Text('Is Consumable?'),
                value: _isConsumable,
                onChanged: (val) {
                  setState(() {
                    _isConsumable = val;
                  });
                },
              ),
              if (_isConsumable)
                TextFormField(
                  controller: _expiryCtrl,
                  decoration: const InputDecoration(
                    labelText: 'Expiry Date (YYYY-MM-DD)',
                  ),
                  validator: (v) {
                    if (v == null || DateTime.tryParse(v.trim()) == null) {
                      return 'Enter a valid date, e.g. 2026-12-31';
                    }
                    return null;
                  },
                )
              else
                TextFormField(
                  controller: _warrantyCtrl,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(labelText: 'Warranty Months'),
                  validator: (v) {
                    final n = int.tryParse(v ?? '');
                    if (n == null || n < 0) return 'Enter warranty months (integer)';
                    return null;
                  },
                ),
              const SizedBox(height: 16),
              ElevatedButton(onPressed: _submit, child: const Text('Save Item')),
            ],
          ),
        ),
      ),
    );
  }
}

// STEP 4: Screen 2 - Stateless detail view
class DetailScreen extends StatelessWidget {
  final Item item;

  const DetailScreen({super.key, required this.item});

  @override
  Widget build(BuildContext context) {
    final it = item; // local copy so Dart can promote the type
    return Scaffold(
      appBar: AppBar(title: const Text('Item Details')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Card(
              child: Container(
                width: double.infinity,
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('ID: ${it.id}'),
                    Text('Name: ${it.name}', style: const TextStyle(fontSize: 20)),
                    Text('Quantity: ${it.quantity}'),
                    if (it is Durable) Text('Warranty: ${it.warrantyMonths} months'),
                  ],
                ),
              ),
            ),
            if (it is Consumable)
              Card(
                color: Colors.amber.shade100,
                child: Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(16),
                  child: Text(it.toString()), // overridden toString()
                ),
              ),
          ],
        ),
      ),
    );
  }
}

// STEP 5: Screen 3 - Help/Tips with Wrap
class HelpTipsScreen extends StatelessWidget {
  const HelpTipsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    const tips = [
      'Count stock weekly',
      'Use FIFO for consumables',
      'Set reorder levels',
      'Label shelves clearly',
      'Record warranty dates',
    ];
    return Scaffold(
      appBar: AppBar(title: const Text('Help / Tips')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final t in tips)
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.indigo.shade50,
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Text(t),
              ),
          ],
        ),
      ),
    );
  }
}
