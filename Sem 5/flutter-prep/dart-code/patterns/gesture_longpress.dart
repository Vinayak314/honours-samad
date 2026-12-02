import 'package:flutter/material.dart';

class Task {
  final String title;
  bool done;
  Task(this.title, {this.done = false});
}

void main() => runApp(const MaterialApp(home: TaskPage()));

class TaskPage extends StatefulWidget {
  const TaskPage({super.key});

  @override
  State<TaskPage> createState() => _TaskPageState();
}

class _TaskPageState extends State<TaskPage> {
  final List<Task> _tasks = [Task('Squat'), Task('Bench press'), Task('Run')];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Long-press to complete')),
      body: ListView.builder(
        itemCount: _tasks.length,
        itemBuilder: (context, i) {
          final t = _tasks[i];
          return GestureDetector(
            onLongPress: () {
              setState(() {
                t.done = !t.done;
              });
            },
            child: Card(
              color: t.done ? Colors.green.shade100 : null,
              child: ListTile(
                leading: Icon(t.done ? Icons.check_circle : Icons.circle_outlined),
                title: Text(t.title),
              ),
            ),
          );
        },
      ),
    );
  }
}
