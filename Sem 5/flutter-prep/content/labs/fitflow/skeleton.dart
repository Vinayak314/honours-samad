import 'package:flutter/material.dart';

void main() => runApp(const FitFlowApp());

class FitFlowApp extends StatelessWidget {
  const FitFlowApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: ExerciseLogScreen());
  }
}

// ---------- DART OOP ----------
// TODO: class Exercise { String name; int sets; bool completed }
//       - constructor with named parameters
//       - a named constructor, e.g. Exercise.quick(String name)

// TODO: class WorkoutSession { DateTime sessionDate; int durationMinutes; List<Exercise> exercises }
//       - override toString(): date + total duration

// ---------- SCREEN 1 (Stateful) ----------
class ExerciseLogScreen extends StatefulWidget {
  const ExerciseLogScreen({super.key});

  @override
  State<ExerciseLogScreen> createState() => _ExerciseLogScreenState();
}

class _ExerciseLogScreenState extends State<ExerciseLogScreen> {
  // TODO: GlobalKey<FormState>, two TextEditingControllers, List<Exercise>

  // TODO: _addExercise(): validate the form, then setState to add an Exercise

  // TODO: _endSession(): create WorkoutSession (hard-coded date/duration)
  //       and Navigator.push to SessionSummaryScreen(session: session)

  @override
  Widget build(BuildContext context) {
    // TODO: Scaffold
    //   - appBar
    //   - drawer: Drawer with ListTile 'Statistics' (navigates) + ListTile 'User Profile' (static)
    //   - body: Column [ Form(2 TextFormFields with validators), Expanded(ListView.builder), 'End Session' button ]
    //   - each list item: GestureDetector(onLongPress: toggle completed with setState, show colour / check icon)
    return const Scaffold();
  }
}

// ---------- SCREEN 2 (Stateless) ----------
// TODO: SessionSummaryScreen receives WorkoutSession via constructor.
//       Show session.toString() prominently + list of exercises.

// ---------- SCREEN 3 (Stateless) ----------
// TODO: StatisticsScreen: Center + large fixed Text + Row with two Icon widgets.
