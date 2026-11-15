title: Exam day plan
### Format
50 marks · 2.5 hours · **Q1: attempt 3 of 5 (30 marks, ~10 each)** · **Q3: one app (20 marks)**. Draw neat diagrams. All compulsory. Assume suitable data.

### Time plan (150 min)
| Minutes | What |
| :--- | :--- |
| 0–5 | read both questions, choose the 3 theory questions you know best |
| 5–70 | **Q1:** about 20 min each: definition → points/table → diagram → code/example → one-line conclusion |
| 70–140 | **Q3:** write the app (see template below) |
| 140–150 | check diagrams are labelled, code brackets balanced, all screens done |

### 10-mark theory answer template
1. **Definition** (2 lines)  2. **Key points** (5–6 bullets or a table)  3. **Diagram** (labelled)  4. **Code / example**  5. **Advantages / conclusion**.

### Q3 template (write in this order)
1. `import 'package:flutter/material.dart';` + `void main() => runApp(const MyApp());` + `MaterialApp(home: Screen1())`
2. **Model classes** (OOP: constructor, named constructor, `extends`/`abstract`, `@override toString()`)
3. **Screen 1** `StatefulWidget`: `_formKey`, controllers, list, `setState`, validators, `ListView.builder` in `Expanded`, `GestureDetector`, button → `Navigator.push(... Screen2(obj))`, `Drawer` with 2 `ListTile`s
4. **Screen 2** `StatelessWidget`: `final Obj obj;` + `required this.obj`; show `toString()` and list
5. **Screen 3**: simple `Center`/`Wrap`/`Row`

### Common slips
- `ListView` inside `Column` without `Expanded`
- forgetting `setState`, or mutating outside it
- validator returns `''` instead of `null`
- not calling `Navigator.pop(context)` before pushing from a Drawer
- missing `@override`, missing `required`, missing `super.key`
- unbalanced brackets: write the closing `)` and `}` as you open them
