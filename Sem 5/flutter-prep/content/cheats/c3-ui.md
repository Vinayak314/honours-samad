title: M3 · UI & navigation
### Stateless vs Stateful
Stateless: `build()` only, immutable. Stateful: `createState()` → `State` with mutable vars + `setState()`.
Lifecycle: **createState → initState → didChangeDependencies → build → (setState / didUpdateWidget → build) → deactivate → dispose**.

### Scaffold slots
`appBar` · `body` · `drawer` · `floatingActionButton` · `bottomNavigationBar`.  SnackBar: `ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('x')))`.

### Layout
`Row` (→) `Column` (↓) `Stack` (overlap) `Expanded` (take space) `Container` `Padding` `SizedBox` `Center` `Wrap` `Card`.
`mainAxisAlignment` along · `crossAxisAlignment` across · ListView in Column ⇒ wrap in `Expanded`.

### Lists
```dart
Expanded(child: ListView.builder(itemCount: n, itemBuilder: (ctx, i) => ListTile(title: Text(items[i]))))
GridView.builder(gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2), ...)
```

### Form (4 ingredients)
```dart
final _formKey = GlobalKey<FormState>();
Form(key: _formKey, child: Column(children: [
  TextFormField(validator: (v) => (v == null || v.isEmpty) ? 'Required' : null),
]));
if (_formKey.currentState!.validate()) { /* ok */ }
```
validator: `null` = valid, text = error. Values: `TextEditingController.text` or `onSaved` + `save()`.

### Navigation
```dart
Navigator.push(context, MaterialPageRoute(builder: (_) => Screen2(obj: obj)));
Navigator.pop(context);
Navigator.pushNamed(context, '/x', arguments: obj);
```
Named: `routes` → `onGenerateRoute` → `onUnknownRoute`.  Pass data: **constructor** (typed) / route arguments / result of `pop`.

### Gestures & inputs
`GestureDetector(onTap, onLongPress, onDoubleTap, onPan…)` · `InkWell` ripple · `TextField` `keyboardType` `obscureText` · `DropdownButton<T>` · `SwitchListTile` · `ElevatedButton.styleFrom(backgroundColor:)`.

### Assets & fonts
`pubspec.yaml` → `flutter: assets: [...]`, `fonts: [family, fonts: [asset]]` → `flutter pub get` → `Image.asset('path')`, `TextStyle(fontFamily: ...)`.
