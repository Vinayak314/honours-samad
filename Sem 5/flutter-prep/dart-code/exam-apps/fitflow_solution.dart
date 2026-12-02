// STEP 0: Imports and entry point
import 'package:flutter/material.dart';

void main() => runApp(const FitFlowApp());

class FitFlowApp extends StatelessWidget {
  const FitFlowApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FitFlow',
      theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
      home: const ExerciseLogScreen(),
    );
  }
}

// STEP 1: Dart OOP data model
class Exercise {
  final String name;
  final int sets;
  bool completed;

  // constructor with named parameters
  Exercise({required this.name, required this.sets, this.completed = false});

  // a true named constructor
  Exercise.quick(String name) : this(name: name, sets: 3);
}

class WorkoutSession {
  final DateTime sessionDate;
  final int durationMinutes;
  final List<Exercise> exercises;

  WorkoutSession({
    required this.sessionDate,
    required this.durationMinutes,
    required this.exercises,
  });

  @override
  String toString() {
    final d = '${sessionDate.day}/${sessionDate.month}/${sessionDate.year}';
    return 'Workout on $d - $durationMinutes minutes';
  }
}

// STEP 2: Screen 1 - state, controllers and logic
class ExerciseLogScreen extends StatefulWidget {
  const ExerciseLogScreen({super.key});

  @override
  State<ExerciseLogScreen> createState() => _ExerciseLogScreenState();
}

class _ExerciseLogScreenState extends State<ExerciseLogScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameCtrl = TextEditingController();
  final _setsCtrl = TextEditingController();
  final List<Exercise> _exercises = [];

  @override
  void dispose() {
    _nameCtrl.dispose();
    _setsCtrl.dispose();
    super.dispose();
  }

  void _addExercise() {
    if (_formKey.currentState!.validate()) {
      setState(() {
        _exercises.add(Exercise(
          name: _nameCtrl.text.trim(),
          sets: int.parse(_setsCtrl.text),
        ));
      });
      _nameCtrl.clear();
      _setsCtrl.clear();
    }
  }

  void _endSession() {
    // hard-coded date and duration, as the question allows
    final session = WorkoutSession(
      sessionDate: DateTime(2025, 11, 26),
      durationMinutes: 45,
      exercises: _exercises,
    );
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => SessionSummaryScreen(session: session)),
    );
  }

  // STEP 3: Screen 1 - the UI (Scaffold, Drawer, Form, ListView)
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Log Exercises')),
      drawer: Drawer(
        child: ListView(
          children: [
            const DrawerHeader(
              child: Text('FitFlow', style: TextStyle(fontSize: 26)),
            ),
            ListTile(
              leading: const Icon(Icons.bar_chart),
              title: const Text('Statistics'),
              onTap: () {
                Navigator.pop(context); // close the drawer
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const StatisticsScreen()),
                );
              },
            ),
            const ListTile(
              leading: Icon(Icons.person),
              title: Text('User Profile'), // static option
            ),
          ],
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            Form(
              key: _formKey,
              child: Column(
                children: [
                  TextFormField(
                    controller: _nameCtrl,
                    decoration: const InputDecoration(labelText: 'Exercise Name'),
                    validator: (v) {
                      if (v == null || v.trim().isEmpty) {
                        return 'Exercise name is required';
                      }
                      return null;
                    },
                  ),
                  TextFormField(
                    controller: _setsCtrl,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Number of Sets'),
                    validator: (v) {
                      final n = int.tryParse(v ?? '');
                      if (n == null || n <= 0) {
                        return 'Enter a positive whole number';
                      }
                      return null;
                    },
                  ),
                  const SizedBox(height: 8),
                  ElevatedButton(
                    onPressed: _addExercise,
                    child: const Text('Add Exercise'),
                  ),
                ],
              ),
            ),
            const Divider(),
            Expanded(
              child: ListView.builder(
                itemCount: _exercises.length,
                itemBuilder: (context, index) {
                  final ex = _exercises[index];
                  return GestureDetector(
                    onLongPress: () {
                      setState(() {
                        ex.completed = !ex.completed;
                      });
                    },
                    child: Card(
                      color: ex.completed ? Colors.green.shade100 : null,
                      child: ListTile(
                        leading: Icon(
                          ex.completed
                              ? Icons.check_circle
                              : Icons.radio_button_unchecked,
                        ),
                        title: Text(ex.name),
                        subtitle: Text('${ex.sets} sets'),
                      ),
                    ),
                  );
                },
              ),
            ),
            ElevatedButton(
              onPressed: _endSession,
              child: const Text('End Session'),
            ),
          ],
        ),
      ),
    );
  }
}

// STEP 4: Screen 2 - StatelessWidget that receives the object
class SessionSummaryScreen extends StatelessWidget {
  final WorkoutSession session;

  const SessionSummaryScreen({super.key, required this.session});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Session Summary')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              session.toString(), // uses the overridden toString()
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            Expanded(
              child: ListView(
                children: [
                  for (final e in session.exercises)
                    ListTile(
                      leading: Icon(e.completed ? Icons.check : Icons.close),
                      title: Text(e.name),
                      subtitle: Text('${e.sets} sets'),
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// STEP 5: Screen 3 - Statistics (Center + Text + Row of Icons)
class StatisticsScreen extends StatelessWidget {
  const StatisticsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Statistics')),
      body: const Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('750 Total Minutes Logged', style: TextStyle(fontSize: 28)),
            SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.timer, size: 40),
                SizedBox(width: 16),
                Icon(Icons.fitness_center, size: 40),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
