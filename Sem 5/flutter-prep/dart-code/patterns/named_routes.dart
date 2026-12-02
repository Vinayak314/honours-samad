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
