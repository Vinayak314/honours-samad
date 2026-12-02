title: Temperature Converter (computed getters & setters)
file: temperature.dart
topics: private field, getter, setter, computed property, named constructor, read-only getter

# Question

Create a class **Temperature** that stores a temperature in Celsius. The program should:

- Store only Celsius, as a private field.
- Provide a getter and setter for `celsius` that does not allow a value below absolute zero (−273.15 °C).
- Provide a getter and setter for `fahrenheit` that convert to and from Celsius (Fahrenheit is not stored).
- Provide a read-only getter for `kelvin`.
- Provide a getter `status`: Freezing (≤ 0), Cold (< 20), Pleasant (< 35), Hot (35 and above).
- Provide a named constructor `Temperature.fromFahrenheit()`.
- Display each temperature in all three units.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Only Celsius stored, private | `double _celsius;` |
| Celsius getter / setter with a check | `set celsius(double value) { if (value < -273.15) ... }` |
| Fahrenheit getter / setter (computed) | `get fahrenheit => _celsius * 9 / 5 + 32;` and `set fahrenheit(f) => celsius = (f - 32) * 5 / 9;` |
| Read-only Kelvin | `double get kelvin => _celsius + 273.15;` – there is no `set kelvin` |
| Status | `String get status` with if conditions |
| Named constructor | `Temperature.fromFahrenheit(double f) : _celsius = (f - 32) * 5 / 9;` |

- This is the key idea of getters/setters: **outside code sees three properties** (`celsius`, `fahrenheit`, `kelvin`), but the class stores only one value.
- The Fahrenheit setter calls the Celsius setter, so the absolute-zero check is reused, not repeated.
- Formulas to remember: F = C × 9/5 + 32, C = (F − 32) × 5/9, K = C + 273.15.

# Code

```dart
// Temperature Converter (computed getters and setters)

class Temperature {
  double _celsius; // only Celsius is stored

  Temperature(this._celsius);

  // Named constructor: create the object from Fahrenheit
  Temperature.fromFahrenheit(double f) : _celsius = (f - 32) * 5 / 9;

  // Getter / setter for Celsius (cannot go below absolute zero)
  double get celsius => _celsius;

  set celsius(double value) {
    if (value < -273.15) {
      print('Error: $value C is below absolute zero.');
    } else {
      _celsius = value;
    }
  }

  // Fahrenheit is NOT stored: the getter and setter convert from/to Celsius
  double get fahrenheit => _celsius * 9 / 5 + 32;
  set fahrenheit(double f) => celsius = (f - 32) * 5 / 9;

  // Kelvin: read-only getter (no setter)
  double get kelvin => _celsius + 273.15;

  String get status {
    if (_celsius <= 0) return 'Freezing';
    if (_celsius < 20) return 'Cold';
    if (_celsius < 35) return 'Pleasant';
    return 'Hot';
  }

  void display() {
    print('${_celsius.toStringAsFixed(1)} C = '
        '${fahrenheit.toStringAsFixed(1)} F = '
        '${kelvin.toStringAsFixed(2)} K  ($status)');
  }
}

void main() {
  Temperature t = Temperature(25);
  t.display();

  t.fahrenheit = 212; // setter converts to Celsius
  t.display();

  t.celsius = -300;   // rejected
  t.celsius = -5;
  t.display();

  Temperature body = Temperature.fromFahrenheit(98.6);
  body.display();
}
```

# Output

```text
25.0 C = 77.0 F = 298.15 K  (Pleasant)
100.0 C = 212.0 F = 373.15 K  (Hot)
Error: -300.0 C is below absolute zero.
-5.0 C = 23.0 F = 268.15 K  (Freezing)
37.0 C = 98.6 F = 310.15 K  (Hot)
```
