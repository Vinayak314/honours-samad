title: M2 · Flutter & setup
### Architecture
**Framework (Dart)** Material/Cupertino → Widgets → Rendering → Foundation  ·  **Engine (C++)** Skia/Impeller, Dart VM, text, platform channels  ·  **Embedder** Android/iOS/Windows/macOS/Linux/Web.

### Project structure
| | |
| :--- | :--- |
| `lib/main.dart` | all Dart code, `main()` → `runApp()` |
| `android/` | Gradle, `AndroidManifest.xml`, icons, signing |
| `ios/` | Xcode `Runner`, `Info.plist`, Podfile |
| `pubspec.yaml` | name, version, SDK, `dependencies`, `assets`, `fonts` |
| `test/` | widget/unit tests |
| `pubspec.lock` | exact versions · `build/`, `.dart_tool/` generated |

### Hot reload vs restart
| | Hot reload `r` | Hot restart `R` | Full restart |
| :--- | :--- | :--- | :--- |
| State | kept | **reset** | reset |
| Speed | <1 s | seconds | slowest |
| Re-runs `main()` | no | yes | yes |
| Needed for | UI/build changes | initState, globals, enums | plugins, native, pubspec assets |

### Setup in 6 lines
Install SDK + PATH → `flutter doctor` → Android Studio + Flutter/Dart plugins → accept licences → create emulator (AVD) → `flutter create app` → `flutter run`.

### Commands
`flutter doctor` · `flutter create` · `flutter run` · `flutter pub get` · `flutter build apk` / `appbundle` / `ipa` · `flutter test` · `flutter clean`.

### Widget trees
Widget tree (config) → Element tree (live instances) → RenderObject tree (layout/paint). Everything is a widget.
