import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: ChoicePage()));

class ChoicePage extends StatefulWidget {
  const ChoicePage({super.key});

  @override
  State<ChoicePage> createState() => _ChoicePageState();
}

class _ChoicePageState extends State<ChoicePage> {
  String _city = 'London';
  bool _isConsumable = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dropdown + Switch')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            DropdownButton<String>(
              value: _city,
              isExpanded: true,
              items: ['London', 'Tokyo', 'Mumbai']
                  .map((c) => DropdownMenuItem(value: c, child: Text(c)))
                  .toList(),
              onChanged: (value) {
                setState(() {
                  _city = value!;
                });
              },
            ),
            Text('Selected: $_city'),
            SwitchListTile(
              title: const Text('Is Consumable?'),
              value: _isConsumable,
              onChanged: (v) => setState(() => _isConsumable = v),
            ),
            if (_isConsumable)
              const TextField(decoration: InputDecoration(labelText: 'Expiry date'))
            else
              const TextField(decoration: InputDecoration(labelText: 'Warranty months')),
          ],
        ),
      ),
    );
  }
}
