import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: ListPage()));

class ListPage extends StatelessWidget {
  const ListPage({super.key});

  @override
  Widget build(BuildContext context) {
    final names = ['Squat', 'Bench press', 'Deadlift', 'Row'];
    return Scaffold(
      appBar: AppBar(title: const Text('Exercises')),
      body: Column(
        children: [
          const Padding(
            padding: EdgeInsets.all(12),
            child: Text('Today'),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: names.length,
              itemBuilder: (context, index) {
                return ListTile(
                  leading: CircleAvatar(child: Text('${index + 1}')),
                  title: Text(names[index]),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
