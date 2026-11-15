title: Abstract class + subclasses
module: 1
exam: Set B Q3 (Item, Consumable, Durable)
parsons: no

# When

Set B asks for an `abstract class Item` and two subclasses, one of which overrides `toString()`. Examiners look for: `abstract`, `extends`, passing fields up with `super`, `@override`.

# Code

```dart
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
  String toString() =>
      '$name (qty $quantity), expires ${expiryDate.day}/${expiryDate.month}/${expiryDate.year}';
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

void main() {
  final Item milk = Consumable(
      id: 'c1', name: 'Milk', quantity: 10, expiryDate: DateTime(2026, 12, 20));
  final Item tv = Durable(id: 'd1', name: 'TV', quantity: 2, warrantyMonths: 24);
  print(milk);
  print(tv.name);
}
```

# Explain

- `abstract class Item` cannot be instantiated (`Item(...)` is an error); it exists to share fields.
- `required super.id` forwards the value to the parent constructor. Older equivalent: `: super(id: id, name: name, quantity: quantity)`.
- `final Item milk = Consumable(...)` – the variable's type is the **parent**, the object is the **child** (polymorphism).
- Only `Consumable` overrides `toString()`; printing a `Durable` would give `Instance of 'Durable'`.
