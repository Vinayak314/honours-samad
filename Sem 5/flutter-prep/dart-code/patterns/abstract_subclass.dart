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
