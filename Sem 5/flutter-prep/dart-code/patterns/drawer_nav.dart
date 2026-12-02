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
