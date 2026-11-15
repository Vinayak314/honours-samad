title: FitFlow – Workout Tracker
kind: app
source: End-sem Set A, Q3 (20 marks)
minutes: 40
order: 1

# Brief

Design and develop a multi-screen Flutter app named **"FitFlow"** to log and track workouts, emphasising **Gestures and UI State Management**.

:::diagram model-fitflow

:::diagram screens-fitflow

- **Dart OOP:** class `Exercise` (name `String`, sets `int`) with a **named constructor**; class `WorkoutSession` (sessionDate `DateTime`, durationMinutes `int`, list of `Exercise`) with an overridden `toString()` returning a summary with the date and total duration.
- **Screen 1 (Stateful):** `Scaffold` + `AppBar`; body is a `Column` with the exercise list in a `ListView.builder`. `TextFormField`s at the top: name (required), sets (positive integer). Each list item is a `GestureDetector`; `onLongPress` marks it complete and visually updates it via `setState()`. An `ElevatedButton` "End Session" creates a `WorkoutSession` (hard-coded duration/date) and navigates to Screen 2 passing it.
- **Screen 2 (Stateless):** receives the session via the constructor, shows `toString()` prominently and the exercises in a `ListView`/`Column`.
- **Drawer on Screen 1:** two `ListTile`s: one opens Screen 3 (Statistics), one static "User Profile". **Screen 3:** `Center` with a large fixed `Text` ("750 Total Minutes Logged") and a `Row` with two `Icon`s.

# Requirements

- Exercise class with name, sets and a named constructor (2)
- WorkoutSession with date, duration and List of Exercise (2)
- toString() overridden with date and total duration (1)
- Screen 1 is a StatefulWidget with Scaffold and AppBar (1)
- Column containing a ListView.builder (inside Expanded) (2)
- Form with two TextFormFields; name validator (required) (2)
- Sets validator accepts only a positive integer (1)
- GestureDetector onLongPress toggles completion using setState with a visible change (2)
- "End Session" ElevatedButton builds WorkoutSession and navigates passing it (2)
- Screen 2 is Stateless, takes the session through the constructor, shows toString() and the exercises (2)
- Drawer with two ListTiles, one navigating to Screen 3 (2)
- Screen 3: Center + large Text + Row of two Icons (1)

# Blanks

- required this.name
- @override
- GlobalKey<FormState>
- TextEditingController()
- _formKey.currentState!.validate()
- setState
- Navigator.push
- MaterialPageRoute
- Drawer
- ListTile
- Navigator.pop
- validator
- TextInputType.number
- Expanded
- ListView.builder
- GestureDetector
- onLongPress
- setState
- session.toString()
- Center
- Row

# Walkthrough

## STEP 0

Every exam app starts the same way: import `material.dart`, a `main()` that calls `runApp`, and a root `MaterialApp` whose `home` is Screen 1. Memorise this 12-line block; it is free marks.

## STEP 1

Write the **model classes first** – they are the easiest marks. `Exercise` has `final` fields, a constructor with **named parameters** (`required this.name`) and a **named constructor** `Exercise.quick(...)` that redirects to the main one with `: this(...)`. `completed` is not `final` because long-press changes it. `WorkoutSession` overrides `toString()` with `@override` and uses string interpolation for the date and duration.

## STEP 2

Screen 1 is **Stateful** because the exercise list changes. Create the `GlobalKey<FormState>` that links the Form to your code, one controller per field (so you can read and clear them), and the `List<Exercise>`. `_addExercise` calls `validate()`; only when it returns true do you call `setState` to add to the list. `_endSession` builds a `WorkoutSession` with hard-coded date/duration and pushes Screen 2 **passing the object through the constructor**. Always `dispose()` controllers.

## STEP 3

The UI. `Scaffold` has three named slots: `appBar`, `drawer`, `body`. The **drawer** contains a `ListView` of `ListTile`s; the first calls `Navigator.pop(context)` to close the drawer, then pushes Screen 3. The **body Column** has the `Form`, a `Divider`, an `Expanded` list and the End Session button. The list must be wrapped in `Expanded` – a `ListView` inside a `Column` without a bounded height throws a layout error. Each item is wrapped in `GestureDetector(onLongPress: ...)`, where `setState` flips `completed`; the `Card` colour and icon depend on it.

## STEP 4

Screen 2 is **Stateless** – it only displays. The session arrives as a `final` field set through `this.session` in the constructor. `session.toString()` calls your overridden method. A collection-`for` inside a `ListView` children list is a compact way to render each exercise.

## STEP 5

The simplest screen: `Center` → `Column(mainAxisSize: MainAxisSize.min)` → big `Text` + `Row` of two `Icon`s. The question wants a `Row` to show horizontal layout.
