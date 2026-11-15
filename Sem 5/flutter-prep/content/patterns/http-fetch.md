title: HTTP GET + JSON + FutureBuilder
module: 4
exam: Set A Q1(iv)
parsons: no

# When

"Explain the HTTP communication process in Flutter" – and Syllabus 4.1 (Flutter Photos API, JSON, http package). Needs `http` in `pubspec.yaml`.

# Code

```dart
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

class Photo {
  final int id;
  final String title;
  final String thumbnailUrl;

  Photo({required this.id, required this.title, required this.thumbnailUrl});

  factory Photo.fromJson(Map<String, dynamic> json) {
    return Photo(
      id: json['id'] as int,
      title: json['title'] as String,
      thumbnailUrl: json['thumbnailUrl'] as String,
    );
  }
}

Future<List<Photo>> fetchPhotos() async {
  final response = await http.get(
    Uri.parse('https://jsonplaceholder.typicode.com/photos?_limit=20'),
  );
  if (response.statusCode == 200) {
    final List data = jsonDecode(response.body);
    return data.map((e) => Photo.fromJson(e)).toList();
  } else {
    throw Exception('Failed to load photos (${response.statusCode})');
  }
}

void main() => runApp(const MaterialApp(home: PhotoPage()));

class PhotoPage extends StatefulWidget {
  const PhotoPage({super.key});

  @override
  State<PhotoPage> createState() => _PhotoPageState();
}

class _PhotoPageState extends State<PhotoPage> {
  late Future<List<Photo>> _future;

  @override
  void initState() {
    super.initState();
    _future = fetchPhotos();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Photos')),
      body: FutureBuilder<List<Photo>>(
        future: _future,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(child: Text('Error: ${snapshot.error}'));
          }
          final photos = snapshot.data!;
          return ListView.builder(
            itemCount: photos.length,
            itemBuilder: (context, i) => ListTile(
              leading: Image.network(photos[i].thumbnailUrl),
              title: Text(photos[i].title),
            ),
          );
        },
      ),
    );
  }
}
```

# Explain

- `http.get(Uri.parse(url))` returns a **`Future<Response>`**; `await` it inside an `async` function so the UI is not blocked.
- Check `response.statusCode == 200`, then `jsonDecode(response.body)` turns the JSON string into `List`/`Map`.
- `Photo.fromJson` is a **factory constructor** that converts one JSON map into a typed object.
- Call the API **once** in `initState` and store the Future; calling it in `build()` would refetch on every rebuild.
- `FutureBuilder` rebuilds based on the snapshot: waiting → spinner, error → message, data → list.
- Add to `pubspec.yaml`: `http: ^1.x`; on Android add `<uses-permission android:name="android.permission.INTERNET"/>` (release builds).
