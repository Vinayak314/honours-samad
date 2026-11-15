title: M1 · Dart
### Variables

| | reassign | known at | notes |
| :--- | :--- | :--- | :--- |
| `var` | yes | runtime | type inferred |
| `final` | no | runtime | `final now = DateTime.now();` |
| `const` | no | **compile time** | deeply immutable |
| `late` | – | first use | non-nullable, initialised later |

### Null safety
`String?` nullable · `x!` assert non-null · `x ?? 'd'` default · `x?.len` safe call · `x ??= v` assign if null

### Functions
```dart
int add(int a, int b) => a + b;                 // arrow
void f(String a, [int? b]) {}                    // optional positional
void g({required String a, int b = 1}) {}       // named
```
Lambda: `(x) => x * 2` · Higher-order: takes/returns a function (`map`, `where`, `forEach`).

### OOP in one block
```dart
abstract class Item {                       // cannot instantiate
  final String id;
  Item({required this.id});
}
class Consumable extends Item {             // extends = inherit
  final DateTime expiry;
  Consumable({required super.id, required this.expiry});   // super forwards to parent
  Consumable.today(String id) : this(id: id, expiry: DateTime.now());   // named + redirect
  @override
  String toString() => 'Consumable $id';
}
class Printer implements Printable { ... }  // implements = must override everything
```
Constructor kinds: default · generative · **named** · redirecting · `const` · `factory`.

### Collections
`List` ordered, duplicates · `Set` unique · `Map` key→value. `list.map().toList()`, `where`, `fold`, `contains`, `add`, `[...a, ...b]`, collection `if`/`for`.

### Async
`Future<T>` one value later · `async/await` · `Stream<T>` many values · event loop: microtasks before events · `Future.delayed`.

### Style
Classes `UpperCamelCase` · variables/functions/constants `lowerCamelCase` · files `snake_case.dart` · private `_name`.
