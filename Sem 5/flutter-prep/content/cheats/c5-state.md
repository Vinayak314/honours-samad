title: M5 · State management
### State
Data that changes and affects the UI. **UI = f(state)**. Ephemeral (one widget) vs app state (shared).

### Approaches
| | setState | Provider | BLoC |
| :--- | :--- | :--- | :--- |
| Scope | one widget | app-wide | app-wide |
| Boilerplate | none | low | high |
| Testability | low | good | excellent |
| Best for | small local UI | most apps | large/complex |

### Lifting state up
Data **down** (constructor) · events **up** (callbacks: `VoidCallback`, `ValueChanged<T>`). Problem: prop drilling → Provider.

### Provider (3 steps)
```dart
class Cart extends ChangeNotifier { void add() { ...; notifyListeners(); } }
ChangeNotifierProvider(create: (_) => Cart(), child: MyApp())
context.watch<Cart>()   // read + rebuild      context.read<Cart>().add()   // call
```

### BLoC
UI → **Event** → Bloc → **State** → UI. `BlocProvider` · `BlocBuilder` · `context.read<B>().add(Event())`. Built on **Streams**.

### Streams
`Stream<T>` many values over time · `StreamController<T>` (`sink.add`, `stream`) · single-subscription vs `.broadcast()` · `StreamBuilder` · always `close()`.
BLoC access issues: wrong scope (`BlocProvider.value`), new Bloc in `build()`, not closing, boilerplate.
