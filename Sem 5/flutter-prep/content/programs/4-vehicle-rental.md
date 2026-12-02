title: Vehicle Rental System
file: vehicle_rental.dart
topics: inheritance, super constructor, method overriding, polymorphism

# Question

Write a Dart program to implement a Vehicle Rental System using Object-Oriented Programming concepts.

1. Create a base class **VehicleRental** containing vehicle number, number of rental days and base rental price per day.
2. Create three subclasses: **Car**, **Bike** and **Truck**.
3. Each subclass should have its own additional (extra) charges depending on the type of vehicle.
4. Calculate: base rental amount = number of days × base price per day; extra charges based on vehicle type; total rental amount = base rental amount + extra charges.
5. Display the vehicle number, base amount, extra charges and final total amount.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Base class | `VehicleRental` with `vehicleNumber`, `days`, `pricePerDay` |
| Three subclasses | `class Car extends VehicleRental`, `Bike`, `Truck` |
| Calling the parent constructor | `: super(number, days, pricePerDay)` |
| Own extra charges | each subclass **overrides** `extraCharges()` with `@override` |
| Base / total amount | `baseAmount()` and `totalAmount()` are written once in the base class |
| Display | `display()` in the base class prints all four values |

Extra charges used (you can choose your own, just state them):

- **Car** – Rs. 200 per day insurance
- **Bike** – flat Rs. 100 helmet charge
- **Truck** – 10% of the base amount + Rs. 1000 loading fee

- **Polymorphism**: the list is `List<VehicleRental>`, but `v.display()` calls the right `extraCharges()` for a Car, Bike or Truck at runtime.
- `runtimeType` prints the actual class name of the object (Car / Bike / Truck).

# Code

```dart
// Vehicle Rental System

// Base class
class VehicleRental {
  String vehicleNumber;
  int days;
  double pricePerDay;

  VehicleRental(this.vehicleNumber, this.days, this.pricePerDay);

  // Base rental amount = days x price per day
  double baseAmount() => days * pricePerDay;

  // Each subclass overrides this with its own extra charges
  double extraCharges() => 0;

  // Total = base amount + extra charges
  double totalAmount() => baseAmount() + extraCharges();

  void display() {
    print('Vehicle Number : $vehicleNumber (${runtimeType})');
    print('Base Amount    : Rs. ${baseAmount()}');
    print('Extra Charges  : Rs. ${extraCharges()}');
    print('Total Amount   : Rs. ${totalAmount()}');
    print('-----------------------------------');
  }
}

// Car: Rs. 200 per day for insurance
class Car extends VehicleRental {
  Car(String number, int days, double pricePerDay) : super(number, days, pricePerDay);

  @override
  double extraCharges() => days * 200;
}

// Bike: flat Rs. 100 for helmet
class Bike extends VehicleRental {
  Bike(String number, int days, double pricePerDay) : super(number, days, pricePerDay);

  @override
  double extraCharges() => 100;
}

// Truck: 10% of base amount as heavy-vehicle charge + Rs. 1000 loading fee
class Truck extends VehicleRental {
  Truck(String number, int days, double pricePerDay) : super(number, days, pricePerDay);

  @override
  double extraCharges() => baseAmount() * 0.10 + 1000;
}

void main() {
  List<VehicleRental> rentals = [
    Car('MH01AB1234', 3, 1500),
    Bike('MH02CD5678', 2, 400),
    Truck('MH03EF9012', 4, 3000),
  ];

  print('======= VEHICLE RENTAL BILL =======');
  for (var v in rentals) {
    v.display(); // each object uses its own extraCharges()
  }
}
```

# Output

```text
======= VEHICLE RENTAL BILL =======
Vehicle Number : MH01AB1234 (Car)
Base Amount    : Rs. 4500.0
Extra Charges  : Rs. 600.0
Total Amount   : Rs. 5100.0
-----------------------------------
Vehicle Number : MH02CD5678 (Bike)
Base Amount    : Rs. 800.0
Extra Charges  : Rs. 100.0
Total Amount   : Rs. 900.0
-----------------------------------
Vehicle Number : MH03EF9012 (Truck)
Base Amount    : Rs. 12000.0
Extra Charges  : Rs. 2200.0
Total Amount   : Rs. 14200.0
-----------------------------------
```
