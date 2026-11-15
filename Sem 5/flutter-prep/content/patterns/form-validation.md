title: Form + TextFormField validation
module: 3
exam: Set A Q1(iii), Set A and B Q3
parsons: no

# When

Any "name required / must be a positive integer" requirement. Memorise the **four ingredients**: `GlobalKey<FormState>`, `Form(key: …)`, `validator:`, `_formKey.currentState!.validate()`.

# Code

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: FormPage()));

class FormPage extends StatefulWidget {
  const FormPage({super.key});

  @override
  State<FormPage> createState() => _FormPageState();
}

class _FormPageState extends State<FormPage> {
  final _formKey = GlobalKey<FormState>();
  final _nameCtrl = TextEditingController();
  final _qtyCtrl = TextEditingController();

  @override
  void dispose() {
    _nameCtrl.dispose();
    _qtyCtrl.dispose();
    super.dispose();
  }

  void _submit() {
    if (_formKey.currentState!.validate()) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Saved ${_nameCtrl.text} x${_qtyCtrl.text}')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Form')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              TextFormField(
                controller: _nameCtrl,
                decoration: const InputDecoration(labelText: 'Name'),
                validator: (v) {
                  if (v == null || v.trim().isEmpty) return 'Name is required';
                  return null;
                },
              ),
              TextFormField(
                controller: _qtyCtrl,
                keyboardType: TextInputType.number,
                decoration: const InputDecoration(labelText: 'Quantity'),
                validator: (v) {
                  final n = int.tryParse(v ?? '');
                  if (n == null || n <= 0) return 'Enter a positive integer';
                  return null;
                },
              ),
              const SizedBox(height: 16),
              ElevatedButton(onPressed: _submit, child: const Text('Save')),
            ],
          ),
        ),
      ),
    );
  }
}
```

# Explain

- `GlobalKey<FormState>` is a handle to the Form's `FormState`; you must pass the **same key** to `Form(key: _formKey)`.
- A `validator` receives the text and returns **`null` when valid** or an **error String** when invalid (shown in red under the field).
- `validate()` runs **every** validator and returns `true` only if all passed.
- `int.tryParse` returns `null` for non-numbers, so one `n == null || n <= 0` check covers "not a number" and "not positive".
- Other form niceties: `keyboardType`, `obscureText: true` (password), `hintText`/`labelText` in `InputDecoration`.
