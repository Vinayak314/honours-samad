title: Drawer with two ListTiles
module: 3
exam: Set A and Set B Q3 (Drawer on Screen 1)
parsons: no

# When

Both end-sem papers: "implement a Drawer containing two ListTile widgets – one navigates to Screen 3, one is a static option".

# Code

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: Screen1()));

class Screen1 extends StatelessWidget {
  const Screen1({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Screen 1')),
      drawer: Drawer(
        child: ListView(
          children: [
            const DrawerHeader(child: Text('Menu')),
            ListTile(
              leading: const Icon(Icons.bar_chart),
              title: const Text('Statistics'),
              onTap: () {
                Navigator.pop(context);
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const Screen3()),
                );
              },
            ),
            const ListTile(
              leading: Icon(Icons.person),
              title: Text('User Profile'),
            ),
          ],
        ),
      ),
      body: const Center(child: Text('Open the drawer (top-left)')),
    );
  }
}

class Screen3 extends StatelessWidget {
  const Screen3({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Statistics')),
      body: const Center(child: Text('750 Total Minutes Logged')),
    );
  }
}
```

# Explain

- The `drawer:` slot automatically adds the hamburger icon to the AppBar.
- `Navigator.pop(context)` **closes the drawer first** – without it the drawer would still be open when you come back.
- The static `ListTile` has no `onTap`, so it does nothing – exactly what "static option" means.
- `ListTile` = `leading` icon + `title` (+ optional `subtitle`, `trailing`, `onTap`).
