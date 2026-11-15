title: M4 · API & Firebase
### HTTP process
Client (app) → **request** (method, URL, headers, body) → server → **response** (status, body JSON).
Methods: GET read · POST create · PUT/PATCH update · DELETE remove. Status: 200 OK · 201 created · 400 · 401 · 404 · 500.

```dart
final r = await http.get(Uri.parse(url));             // Future<Response>
if (r.statusCode == 200) { final list = jsonDecode(r.body) as List; }
await http.post(uri, headers: {'Content-Type': 'application/json'}, body: jsonEncode(map));
```
Show with **`FutureBuilder`**: waiting → spinner · hasError → message · data → list. Call once in `initState`. Android: INTERNET permission.

### JSON
`jsonDecode(String)` → `Map`/`List` · `jsonEncode(obj)` → String · model with **`factory X.fromJson(Map<String, dynamic> j)`**.

### Firebase
BaaS: Authentication · Realtime Database · Firestore · Storage · FCM · Analytics · Hosting.
Connect: create project in console → register app → `google-services.json` / `GoogleService-Info.plist` (or `flutterfire configure`) → `firebase_core` + services → `await Firebase.initializeApp();` before `runApp`.

```dart
FirebaseAuth.instance.createUserWithEmailAndPassword(email: e, password: p);
FirebaseAuth.instance.signInWithEmailAndPassword(email: e, password: p);
FirebaseAuth.instance.signOut();   // authStateChanges() stream
FirebaseDatabase.instance.ref('path').set({...});  // update, push, remove, get, onValue
```
Realtime DB = one JSON tree, live sync, offline cache, security rules.
