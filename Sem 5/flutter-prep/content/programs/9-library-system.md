title: Library Management System
file: library_system.dart
topics: named constructor, static variable, encapsulation, private list, getters, nullable types

# Question

Write a Dart program for a Library Management System.

1. Create a class **Book** with `id`, `title`, `author` and a private `isIssued` status (read-only getter).
2. Use a **static** variable to count the total number of Book objects created.
3. Provide a **named constructor** `Book.anonymous()` for books with an unknown author.
4. Create a class **Library** that keeps a private list of books and has methods `addBook()`, `issueBook()`, `returnBook()` and `showBooks()`.
5. Do not allow issuing a book that is already issued or does not exist.
6. Use getters to show the number of available and issued books.

# Explain

| Requirement | Where it is in the code |
| --- | --- |
| Private status + read-only getter | `bool _isIssued = false;` and `bool get isIssued => _isIssued;` |
| Static counter | `static int totalBooks = 0;` increased in the constructor, read as `Book.totalBooks` |
| Named constructor | `Book.anonymous(int id, String title) : this(id, title, 'Unknown');` |
| Private list | `final List<Book> _books = [];` – only changed through Library's methods |
| Issue / return checks | `issueBook()` checks "not found" and "already issued" before changing the status |
| Count getters | `availableCount` and `issuedCount` are computed from the list |

- A **static** member belongs to the **class**, not to each object, so every Book shares the same `totalBooks`.
- `: this(...)` in a named constructor **redirects** to the main constructor (so the counter still increases).
- `Book?` means the method may return `null` (book not found); we check `b == null` before using it.
- `Library` can change `b._isIssued` because privacy in Dart is per **file**; outside this file only the `isIssued` getter is visible.

# Code

```dart
// Library Management System (named constructor, static members, encapsulation)

class Book {
  static int totalBooks = 0; // shared by ALL Book objects

  int id;
  String title;
  String author;
  bool _isIssued = false; // private

  Book(this.id, this.title, this.author) {
    totalBooks++;
  }

  // Named constructor for a book whose author is unknown
  Book.anonymous(int id, String title) : this(id, title, 'Unknown');

  bool get isIssued => _isIssued; // getter only: no public setter

  @override
  String toString() => '$id. $title by $author [${_isIssued ? 'Issued' : 'Available'}]';
}

class Library {
  final List<Book> _books = []; // private list: changed only through methods

  void addBook(Book b) => _books.add(b);

  // Getters that compute values from the list
  int get availableCount => _books.where((b) => !b.isIssued).length;
  int get issuedCount => _books.length - availableCount;

  Book? _find(int id) {
    for (Book b in _books) {
      if (b.id == id) return b;
    }
    return null;
  }

  void issueBook(int id) {
    Book? b = _find(id);
    if (b == null) {
      print('Book $id not found.');
    } else if (b._isIssued) {
      print('"${b.title}" is already issued.');
    } else {
      b._isIssued = true;
      print('Issued "${b.title}".');
    }
  }

  void returnBook(int id) {
    Book? b = _find(id);
    if (b == null || !b._isIssued) {
      print('Book $id was not issued.');
    } else {
      b._isIssued = false;
      print('Returned "${b.title}".');
    }
  }

  void showBooks() {
    print('---- Books ----');
    for (Book b in _books) {
      print(b);
    }
    print('Available: $availableCount, Issued: $issuedCount, Total created: ${Book.totalBooks}');
  }
}

void main() {
  Library lib = Library();
  lib.addBook(Book(1, 'Clean Code', 'Robert Martin'));
  lib.addBook(Book(2, 'Flutter in Action', 'Eric Windmill'));
  lib.addBook(Book.anonymous(3, 'Old Notes'));

  lib.issueBook(2);
  lib.issueBook(2); // already issued
  lib.issueBook(9); // not found
  lib.showBooks();

  lib.returnBook(2);
  lib.showBooks();
}
```

# Output

```text
Issued "Flutter in Action".
"Flutter in Action" is already issued.
Book 9 not found.
---- Books ----
1. Clean Code by Robert Martin [Available]
2. Flutter in Action by Eric Windmill [Issued]
3. Old Notes by Unknown [Available]
Available: 2, Issued: 1, Total created: 3
Returned "Flutter in Action".
---- Books ----
1. Clean Code by Robert Martin [Available]
2. Flutter in Action by Eric Windmill [Available]
3. Old Notes by Unknown [Available]
Available: 3, Issued: 0, Total created: 3
```
