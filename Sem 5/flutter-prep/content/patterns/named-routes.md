title: Named routes, arguments and onGenerateRoute
module: 3
exam: Set B Q1(iii)
parsons: no

# When

"Compare basic navigation, named routes and onGenerateRoute" – and Syllabus 3.3 (Named routes, onGenerateRoute, onUnknownRoute).

# Code

```dart
import 'package:flutter/material.dart';

void main() {
  runApp(MaterialApp(
    initialRoute: '/',
    routes: {
      '/': (context) => const HomeScreen(),
      '/settings': (context) => const SettingsScreen(),
    },
    onGenerateRoute: (settings) {
      if (settings.name == '/profile') {
        final username = settings.arguments as String;
        return MaterialPageRoute(builder: (_) => ProfileScreen(username: username));
      }
      return null;
    },
    onUnknownRoute: (settings) {
      return MaterialPageRoute(builder: (_) => const NotFoundScreen());
    },
  ));
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: Column(
        children: [
          ElevatedButton(
            onPressed: () => Navigator.pushNamed(context, '/settings'),
            child: const Text('Settings (routes map)'),
          ),
          ElevatedButton(
            onPressed: () =>
                Navigator.pushNamed(context, '/profile', arguments: 'vinayak'),
            child: const Text('Profile (onGenerateRoute + argument)'),
          ),
          ElevatedButton(
            onPressed: () => Navigator.pushNamed(context, '/nope'),
            child: const Text('Unknown route'),
          ),
        ],
      ),
    );
  }
}

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) =>
      Scaffold(appBar: AppBar(title: const Text('Settings')));
}

class ProfileScreen extends StatelessWidget {
  final String username;
  const ProfileScreen({super.key, required this.username});

  @override
  Widget build(BuildContext context) =>
      Scaffold(appBar: AppBar(title: Text('Profile: $username')));
}

class NotFoundScreen extends StatelessWidget {
  const NotFoundScreen({super.key});

  @override
  Widget build(BuildContext context) =>
      Scaffold(appBar: AppBar(title: const Text('404 - Not found')));
}
```

# Explain

- **`routes`**: a static map `{name: builder}` – simple, but cannot take typed constructor arguments.
- **`Navigator.pushNamed(context, '/x', arguments: obj)`** – the arguments travel in `RouteSettings.arguments`.
- **`onGenerateRoute`**: called when the name is **not** in `routes`; lets you read `settings.name` / `settings.arguments`, cast them and pass them to a constructor. Return `null` if you don't handle the name.
- **`onUnknownRoute`**: the fallback "404" page when nothing matched.
- Resolution order: `routes` → `onGenerateRoute` → `onUnknownRoute`.
