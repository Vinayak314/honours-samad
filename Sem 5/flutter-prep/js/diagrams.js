/* Interactive SVG diagrams. Click any box to read what it means.
   Every diagram is deliberately simple so you can redraw it by hand in the exam. */
(function () {
  const W = 760;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const lines = s => String(s == null ? '' : s).split('\n');

  /* ---------- builders (return {W,H,items}) ---------- */
  function flowV(nodes, o = {}) {
    const w = o.w || 380, h = o.h || 50, gap = o.gap || 30, x = (W - w) / 2; let y = 10; const items = [];
    nodes.forEach((n, i) => {
      items.push({ k: 'box', x, y, w, h, t: n.t, s: n.s, d: n.d, c: n.c });
      if (i < nodes.length - 1) items.push({ k: 'line', x1: W / 2, y1: y + h, x2: W / 2, y2: y + h + gap, arrow: 1, t: n.l });
      y += h + gap;
    });
    return { W, H: y - gap + 12, items };
  }
  function flowH(nodes, o = {}) {
    const gap = o.gap || 34, n = nodes.length, w = (W - gap * (n - 1) - 8) / n, h = o.h || 74; const items = [];
    nodes.forEach((nd, i) => {
      const x = 4 + i * (w + gap);
      items.push({ k: 'box', x, y: 10, w, h, t: nd.t, s: nd.s, d: nd.d, c: nd.c });
      if (i < n - 1) items.push({ k: 'line', x1: x + w, y1: 10 + h / 2, x2: x + w + gap, y2: 10 + h / 2, arrow: 1, t: nd.l });
    });
    return { W, H: h + 20, items };
  }
  function stack(nodes, o = {}) {
    const h = o.h || 78, gap = 12; const items = []; let y = 10;
    nodes.forEach(n => { items.push({ k: 'box', x: 10, y, w: W - 20, h: n.h || h, t: n.t, s: n.s, d: n.d, c: n.c }); y += (n.h || h) + gap; });
    return { W, H: y - gap + 12, items };
  }
  function seq(actors, msgs) {
    const n = actors.length, step = W / n, items = []; const xs = actors.map((a, i) => step * (i + .5));
    const H = 90 + msgs.length * 50;
    actors.forEach((a, i) => {
      items.push({ k: 'line', x1: xs[i], y1: 50, x2: xs[i], y2: H - 10, dash: 1 });
      items.push({ k: 'box', x: xs[i] - 70, y: 8, w: 140, h: 40, t: a.t, s: a.s, d: a.d });
    });
    msgs.forEach((m, i) => {
      const y = 82 + i * 50, a = actors.findIndex(z => z.id === m.from), b = actors.findIndex(z => z.id === m.to);
      items.push({ k: 'line', x1: xs[a], y1: y, x2: xs[b], y2: y, arrow: 1, dash: m.back ? 1 : 0 });
      items.push({ k: 'text', x: (xs[a] + xs[b]) / 2, y: y - 7, t: m.t, a: 'middle' });
      if (m.d) items.push({ k: 'box', x: Math.min(xs[a], xs[b]) + 6, y: y - 24, w: Math.abs(xs[b] - xs[a]) - 12, h: 28, t: '', d: m.t + ' — ' + m.d, ghost: 1 });
    });
    return { W, H, items };
  }
  function tree(root) {
    const items = []; let leaf = 0; const LW = 128, BH = 42, LV = 78;
    const pos = (n, d) => {
      if (!n.kids || !n.kids.length) { n.x = leaf++ * LW + LW / 2; } else { n.kids.forEach(k => pos(k, d + 1)); n.x = (n.kids[0].x + n.kids[n.kids.length - 1].x) / 2; }
      n.y = 10 + d * LV; n.depth = d;
    };
    pos(root, 0);
    let maxD = 0;
    const walk = n => {
      maxD = Math.max(maxD, n.depth);
      (n.kids || []).forEach(k => { items.push({ k: 'line', x1: n.x, y1: n.y + BH, x2: k.x, y2: k.y, dash: 0 }); walk(k); });
    };
    walk(root);
    const draw = n => { items.push({ k: 'box', x: n.x - 58, y: n.y, w: 116, h: BH, t: n.t, s: n.s, d: n.d, c: n.c }); (n.kids || []).forEach(draw); };
    draw(root);
    return { W: Math.max(W, leaf * LW), H: 10 + maxD * LV + BH + 12, items };
  }
  const cls = (x, y, w, name, members, o = {}) => ({ k: 'cls', x, y, w, t: name, m: members, abs: o.abs, d: o.d });

  /* ---------- diagram catalogue ---------- */
  const D = {};
  const add = (key, title, cap, spec) => { D[key] = { title, cap, spec }; };

  add('stateful-lifecycle', 'StatefulWidget lifecycle', 'Learn the ORDER, then the one-line job of each method.', flowV([
    { t: 'createState()', s: 'called once when the widget is created', d: 'Creates the State object that will hold the mutable data. Runs exactly once per widget instance.' },
    { t: 'initState()', s: 'one-time setup', d: 'Called once when the State is inserted into the tree. Initialise controllers, start listeners, load first data. Call super.initState() first.' },
    { t: 'didChangeDependencies()', s: 'inherited widget changed', d: 'Called right after initState and again whenever an InheritedWidget this State depends on (Theme, MediaQuery, Provider) changes.' },
    { t: 'build()', s: 'returns the UI', d: 'Describes the UI for the current state. Can run many times, so keep it fast and free of side effects.', c: 1 },
    { t: 'setState()  /  didUpdateWidget()', s: 'rebuild triggers → build() runs again', d: 'setState() = you changed data, schedule a rebuild. didUpdateWidget() = the parent rebuilt with new configuration for this widget. Either way build() runs again.', c: 2 },
    { t: 'deactivate()', s: 'removed from the tree (maybe temporarily)', d: 'Called when the State is removed from the tree. It may be re-inserted elsewhere in the same frame.' },
    { t: 'dispose()', s: 'permanent cleanup', d: 'Called when the State is permanently destroyed. Dispose controllers, cancel timers and stream subscriptions to avoid memory leaks. Call super.dispose() last.', c: 3 }
  ], { h: 46, gap: 22 }));

  add('stateless-vs-stateful', 'StatelessWidget vs StatefulWidget', 'Both widgets are immutable; the State object is what changes.', (() => {
    const items = [
      { k: 'box', x: 10, y: 10, w: 340, h: 46, t: 'StatelessWidget', d: 'Configuration is fixed once created. It only changes when the parent gives it new data.' },
      { k: 'box', x: 10, y: 80, w: 340, h: 50, t: 'final fields (immutable)', s: 'title, icon, label...' },
      { k: 'line', x1: 180, y1: 130, x2: 180, y2: 162, arrow: 1 },
      { k: 'box', x: 10, y: 162, w: 340, h: 50, t: 'build(context)', s: 'same input → same UI', c: 1 },
      { k: 'box', x: 410, y: 10, w: 340, h: 46, t: 'StatefulWidget', d: 'The widget itself is still immutable. It creates a separate State object that survives rebuilds and holds mutable data.' },
      { k: 'line', x1: 580, y1: 56, x2: 580, y2: 80, arrow: 1, t: 'createState()' },
      { k: 'box', x: 410, y: 80, w: 340, h: 50, t: 'State object', s: 'mutable variables + lifecycle' },
      { k: 'line', x1: 580, y1: 130, x2: 580, y2: 162, arrow: 1, t: 'setState()' },
      { k: 'box', x: 410, y: 162, w: 340, h: 50, t: 'build(context)', s: 'new state → new UI', c: 1 }
    ];
    return { W, H: 226, items };
  })());

  add('architecture', 'Flutter architecture (3 layers)', 'Top = what you write, bottom = the OS.', stack([
    { t: 'FRAMEWORK  (Dart)', s: 'Material / Cupertino  →  Widgets  →  Rendering  →  Animation · Painting · Gestures · Foundation', d: 'Written in Dart. This is the layer you use: widgets, layout, gestures, animation and the Material/Cupertino design libraries.', h: 96 },
    { t: 'ENGINE  (C / C++)', s: 'Skia / Impeller rendering · Dart runtime · text layout · platform channels', d: 'Low-level portable runtime. Rasterises every frame (Skia/Impeller), hosts the Dart VM, lays out text, and passes messages to the platform.', c: 1, h: 78 },
    { t: 'EMBEDDER  (platform specific)', s: 'Android · iOS · Windows · macOS · Linux · Web', d: 'Native shell for each OS. Creates the window/surface, feeds in touch input and the event loop, and exposes native APIs through plugins.', c: 2, h: 70 }
  ]));

  add('widget-tree', 'The widget tree', 'Everything is a widget; widgets nest to form a tree.', tree({
    t: 'MaterialApp', d: 'Root widget: theme, routes, home screen.', kids: [{
      t: 'Scaffold', d: 'Page skeleton.', kids: [
        { t: 'AppBar', kids: [{ t: 'Text' }] },
        { t: 'Column', s: 'body', kids: [{ t: 'Text' }, { t: 'ElevatedButton', kids: [{ t: 'Text' }] }] },
        { t: 'FAB', s: 'FloatingActionButton', kids: [{ t: 'Icon' }] }]
    }]
  }));

  add('scaffold', 'Anatomy of a Scaffold', 'Click each region.', (() => {
    const items = [
      { k: 'box', x: 230, y: 10, w: 300, h: 420, t: '', d: 'Scaffold = the page skeleton of Material Design.', ghost: 1 },
      { k: 'box', x: 230, y: 10, w: 300, h: 46, t: 'appBar: AppBar', s: 'title · leading · actions', d: 'Top bar. Shows the title, a leading icon (the drawer hamburger appears automatically when a drawer exists) and action buttons.', c: 1 },
      { k: 'box', x: 230, y: 56, w: 300, h: 296, t: 'body', s: 'your screen content', d: 'The main content, usually Column / ListView / Center. Scrolls or fills the remaining space.' },
      { k: 'box', x: 20, y: 56, w: 190, h: 296, t: 'drawer: Drawer', s: 'slides in from the left', d: 'Side navigation panel opened with the hamburger icon or an edge swipe. Usually contains a ListView of ListTile items. Navigator.pop(context) closes it.', c: 2 },
      { k: 'box', x: 238, y: 298, w: 200, h: 40, t: 'SnackBar', s: 'short message', d: 'Temporary message at the bottom: ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(...))).', c: 3 },
      { k: 'box', x: 458, y: 286, w: 62, h: 56, t: 'FAB', d: 'floatingActionButton: FloatingActionButton(onPressed: ..., child: Icon(Icons.add)). The main action of the screen.', c: 2 },
      { k: 'box', x: 230, y: 352, w: 300, h: 78, t: 'bottomNavigationBar', s: 'BottomNavigationBar / NavigationBar', d: 'Switches between top-level screens (2–5 destinations). Controlled by currentIndex + onTap with setState.', c: 1 }
    ];
    return { W, H: 442, items };
  })());

  add('routes', 'How named routes are resolved', 'Order matters: routes → onGenerateRoute → onUnknownRoute.', flowV([
    { t: "Navigator.pushNamed(context, '/details', arguments: x)", d: 'You ask the Navigator for a route by name, optionally passing arguments.' },
    { t: "1. Look in MaterialApp.routes map", s: 'static table { name : builder }', d: 'If the name is a key in the routes map, its builder creates the page. Arguments are read in the page with ModalRoute.of(context)!.settings.arguments.', c: 1, l: 'not found' },
    { t: '2. onGenerateRoute(RouteSettings)', s: 'your function: build the route dynamically', d: 'Receives settings.name and settings.arguments. Lets you parse the name, validate or cast arguments and pass them to a constructor. Returns a Route or null.', c: 2, l: 'returns null' },
    { t: '3. onUnknownRoute', s: 'fallback "404 page"', d: 'Last resort when nothing matched. Typically returns a NotFound screen.', c: 3 }
  ], { h: 48, gap: 26 }));

  add('form-flow', 'Form validation flow', 'Key → Form → validators → validate().', flowV([
    { t: 'final _formKey = GlobalKey<FormState>()', d: 'A key that lets you reach the FormState from anywhere in the State class.' },
    { t: 'Form(key: _formKey, child: Column(...))', d: 'The Form widget groups the fields and owns a FormState.' },
    { t: 'TextFormField(validator: (v) { ... })', s: 'one validator per field', d: 'Each validator returns null when the input is valid or an error String when invalid.', c: 1 },
    { t: 'onPressed: _formKey.currentState!.validate()', s: 'runs ALL validators', d: 'FormState.validate() calls every field validator and rebuilds the fields so error text appears.', c: 2 },
    { t: 'true → save / navigate      false → errors shown', d: 'If every validator returned null, validate() returns true and you can use the values. Otherwise the red error messages are shown under the fields.', c: 3 }
  ], { w: 480, h: 44, gap: 24 }));

  add('http-flow', 'HTTP request to a REST API', 'Client → server → JSON → model → UI.', seq([
    { id: 'ui', t: 'Flutter UI', s: 'widget / State' }, { id: 'http', t: 'http package', s: 'Dart client' }, { id: 'api', t: 'REST API server', s: 'e.g. photos endpoint' }
  ], [
    { from: 'ui', to: 'http', t: 'http.get(Uri.parse(url))', d: 'UI (initState / FutureBuilder) starts an async request. The UI thread is not blocked.' },
    { from: 'http', to: 'api', t: 'HTTP GET /photos', d: 'Request sent over the network with method, URL and headers.' },
    { from: 'api', to: 'http', t: '200 OK + JSON body', back: 1, d: 'Server replies with a status code and a JSON string.' },
    { from: 'http', to: 'ui', t: 'Future completes: Response', back: 1, d: 'The Future completes with a Response (statusCode, body).' },
    { from: 'ui', to: 'ui', t: '', d: '' }
  ].filter(m => m.from !== m.to).concat([{ from: 'ui', to: 'http', t: 'jsonDecode → fromJson → setState', d: 'Parse JSON into model objects, then setState / FutureBuilder rebuilds the UI.' }])));

  add('json-flow', 'JSON → model objects → UI', '', flowH([
    { t: 'JSON string', s: 'response.body' }, { t: 'jsonDecode()', s: 'dart:convert' }, { t: 'Map / List', s: 'dynamic data' }, { t: 'Model.fromJson', s: 'factory ctor' }, { t: 'List<Model>', s: 'typed data' }, { t: 'Widgets', s: 'ListView.builder' }
  ], { gap: 16, h: 70 }));

  add('eventloop', 'Dart event loop', 'Dart is single-threaded: one loop, two queues.', (() => {
    const items = [
      { k: 'box', x: 20, y: 10, w: 200, h: 56, t: 'main()', s: 'synchronous code runs first', d: 'All normal synchronous code runs to completion before any queued work.' },
      { k: 'line', x1: 220, y1: 38, x2: 280, y2: 38, arrow: 1 },
      { k: 'box', x: 280, y: 10, w: 460, h: 56, t: 'Microtask queue  (high priority)', s: 'scheduleMicrotask, Future.microtask, then-callbacks of completed futures', d: 'Drained completely before the next event is taken.', c: 1 },
      { k: 'line', x1: 510, y1: 66, x2: 510, y2: 100, arrow: 1, t: 'empty?' },
      { k: 'box', x: 280, y: 100, w: 460, h: 56, t: 'Event queue', s: 'I/O, timers (Future.delayed), taps, network responses', d: 'Takes ONE event, runs it, then goes back to check the microtask queue again.', c: 2 },
      { k: 'line', x1: 280, y1: 128, x2: 150, y2: 128, arrow: 0 },
      { k: 'line', x1: 150, y1: 128, x2: 150, y2: 180, arrow: 0 },
      { k: 'box', x: 20, y: 180, w: 720, h: 44, t: 'Event loop repeats while there is work', s: 'await = "pause this function, let the loop continue, resume when the Future completes"', c: 3 }
    ];
    return { W, H: 236, items };
  })());

  add('hot-reload', 'Hot reload vs hot restart vs full restart', '', (() => {
    const col = (x, t, c, rows) => [{ k: 'box', x, y: 10, w: 236, h: 44, t, c }].concat(rows.map((r, i) => ({ k: 'box', x, y: 64 + i * 54, w: 236, h: 46, t: r[0], s: r[1], d: r[2] })));
    const items = [].concat(
      col(8, 'Hot reload  (r)', 1, [['Injects changed code', 'into the running Dart VM', 'Updated source files are sent to the VM and widgets are rebuilt.'], ['State is PRESERVED', 'counters, scroll, input stay', 'The State objects survive, so you keep your place.'], ['Fastest (about 1 second)', 'UI tweaks, layout, colours', 'Best for the build() method and styling changes.'], ['Does NOT re-run main()/initState', 'global/static initialisers unchanged', 'Changes to initState, main(), enums or global variables need a hot restart.']]),
      col(262, 'Hot restart  (R)', 2, [['Reloads ALL code', 'and re-runs main()', 'Throws away the current Dart state and starts the app logic again.'], ['State is RESET', 'back to the initial screen', 'All variables return to their initial values.'], ['Slower than reload', 'still much faster than a rebuild', 'The native app is not rebuilt.'], ['Use after changing', 'initState, main, globals, enums', 'Anything hot reload cannot apply.']]),
      col(516, 'Full restart / rebuild', 3, [['Stop + flutter run again', 'recompiles native code', 'The whole app is rebuilt and reinstalled.'], ['Required for', 'plugins, assets, native code', 'Plugin or native changes cannot be hot loaded.'], ['Slowest', 'tens of seconds', 'Use only when hot reload/restart cannot apply the change.'], ['State is RESET', '', '']])
    );
    return { W, H: 64 + 4 * 54 + 8, items };
  })());

  add('state-flow', 'setState() flow', '', flowH([
    { t: 'User action', s: 'tap / type', d: 'Something happens: a button is tapped, text typed, a Future completes.' }, { t: 'Callback', s: 'onPressed', d: 'Your event handler runs.' }, { t: 'setState(() { ... })', s: 'change variables inside', d: 'You modify state inside the closure. Flutter marks this State as dirty.', c: 1 }, { t: 'build() runs', s: 'framework re-calls it', d: 'The framework schedules a rebuild for the next frame.' }, { t: 'UI updates', s: 'only changed parts repaint', d: 'Flutter diffs the new widget tree against the old one and updates the screen efficiently.', c: 2 }
  ], { gap: 24, h: 74 }));

  add('lifting-state', 'Lifting state up', 'Shared state lives in the nearest common parent.', (() => {
    const items = [
      { k: 'box', x: 230, y: 10, w: 300, h: 60, t: 'Parent  (owns the state)', s: 'int count / List items', d: 'Both children need the same data, so the state is moved UP to their common ancestor.', c: 1 },
      { k: 'box', x: 60, y: 170, w: 260, h: 56, t: 'Child A', s: 'displays the data', d: 'Receives data through its constructor (read-only).' },
      { k: 'box', x: 440, y: 170, w: 260, h: 56, t: 'Child B', s: 'changes the data', d: 'Receives a callback function (VoidCallback / ValueChanged) and calls it to ask the parent to change the state.' },
      { k: 'line', x1: 330, y1: 70, x2: 190, y2: 170, arrow: 1, t: 'data ↓ (constructor)' },
      { k: 'line', x1: 430, y1: 70, x2: 570, y2: 170, arrow: 1, t: 'data ↓' },
      { k: 'line', x1: 640, y1: 170, x2: 560, y2: 96, arrow: 1, dash: 1 },
      { k: 'text', x: 640, y: 126, t: 'callback ↑', a: 'middle' }
    ];
    return { W, H: 240, items };
  })());

  add('provider', 'Provider + ChangeNotifier', '', (() => {
    const items = [
      { k: 'box', x: 20, y: 10, w: 300, h: 64, t: 'ChangeNotifier model', s: 'class Cart extends ChangeNotifier', d: 'Holds the state and business logic. After changing data it calls notifyListeners().', c: 1 },
      { k: 'box', x: 20, y: 130, w: 300, h: 56, t: 'ChangeNotifierProvider', s: 'create: (_) => Cart()', d: 'Placed ABOVE the widgets that need the model (usually around MaterialApp). Makes one instance available to the whole subtree.', c: 2 },
      { k: 'box', x: 430, y: 10, w: 310, h: 64, t: 'Consumer<Cart> / context.watch<Cart>()', s: 'READS and rebuilds on change', d: 'Widgets that display data. They rebuild automatically whenever notifyListeners() is called.' },
      { k: 'box', x: 430, y: 130, w: 310, h: 56, t: 'context.read<Cart>().add(x)', s: 'CALLS methods, no rebuild', d: 'Use inside onPressed to call model methods without subscribing to changes.' },
      { k: 'line', x1: 170, y1: 130, x2: 170, y2: 74, arrow: 1, t: 'provides' },
      { k: 'line', x1: 320, y1: 42, x2: 430, y2: 42, arrow: 1, t: 'notifyListeners()' },
      { k: 'line', x1: 430, y1: 158, x2: 320, y2: 50, arrow: 1, dash: 1 }
    ];
    return { W, H: 200, items };
  })());

  add('bloc', 'BLoC pattern', 'Events go in, States come out, via Streams.', (() => {
    const items = [
      { k: 'box', x: 10, y: 20, w: 190, h: 80, t: 'UI (Widgets)', s: 'BlocBuilder / BlocProvider', d: 'Only displays state and dispatches events. Contains no business logic.' },
      { k: 'box', x: 285, y: 20, w: 190, h: 80, t: 'BLoC', s: 'business logic component', d: 'Receives Events, runs the logic (calls repository/API), and emits new States. Built on Streams.', c: 1 },
      { k: 'box', x: 560, y: 20, w: 190, h: 80, t: 'Repository / API', s: 'data layer', d: 'Talks to the network or database. The BLoC does not know the UI exists.', c: 2 },
      { k: 'line', x1: 200, y1: 44, x2: 285, y2: 44, arrow: 1, t: 'Event' },
      { k: 'line', x1: 285, y1: 82, x2: 200, y2: 82, arrow: 1, dash: 1, t: 'State' },
      { k: 'line', x1: 475, y1: 44, x2: 560, y2: 44, arrow: 1, t: 'request' },
      { k: 'line', x1: 560, y1: 82, x2: 475, y2: 82, arrow: 1, dash: 1, t: 'data' },
      { k: 'text', x: 380, y: 140, t: 'Event Stream (sink) → BLoC → State Stream → UI rebuilds', a: 'middle' }
    ];
    return { W, H: 160, items };
  })());

  add('streams', 'Stream, StreamController and StreamBuilder', '', flowH([
    { t: 'Producer', s: 'sink.add(value)', d: 'Data is pushed into the sink of a StreamController.' }, { t: 'StreamController<T>', s: 'owns the stream', d: 'controller.stream exposes the data; controller.sink accepts it. Always close() it in dispose().', c: 1 }, { t: 'Stream<T>', s: 'values over time', d: 'Single-subscription (one listener) or broadcast (many listeners).' }, { t: 'listen() / StreamBuilder', s: 'consume', d: 'listen() gives a callback per event; StreamBuilder rebuilds a widget for every new snapshot.', c: 2 }
  ], { gap: 26, h: 76 }));

  add('firebase', 'Flutter + Firebase', '', (() => {
    const items = [
      { k: 'box', x: 10, y: 10, w: 250, h: 150, t: 'Flutter app', s: 'firebase_core\nfirebase_auth\nfirebase_database', d: 'Initialise with Firebase.initializeApp() before runApp(). google-services.json (Android) / GoogleService-Info.plist (iOS) link the app to the project.' },
      { k: 'line', x1: 260, y1: 85, x2: 330, y2: 85, arrow: 1, t: 'SDK calls' },
      { k: 'box', x: 330, y: 10, w: 420, h: 150, t: 'Firebase project (Console)', s: '', d: 'Created and configured at console.firebase.google.com. Hosts all backend services for the app.', c: 1 },
      { k: 'box', x: 346, y: 52, w: 190, h: 90, t: 'Authentication', s: 'email/password,\nGoogle, phone...', d: 'Handles users: sign up, sign in, sign out, password reset, tokens.', c: 2 },
      { k: 'box', x: 548, y: 52, w: 190, h: 90, t: 'Realtime Database', s: 'JSON tree,\nlive sync', d: 'Cloud NoSQL database stored as one big JSON tree. Clients listen and receive changes instantly.', c: 3 }
    ];
    return { W, H: 172, items };
  })());

  add('deploy-android', 'Publishing to Google Play', '', flowH([
    { t: 'Keystore', s: 'sign the app', d: 'Generate an upload keystore with keytool and reference it in key.properties / build.gradle.' }, { t: 'Configure', s: 'appId, version, icon', d: 'Set applicationId, versionCode/versionName, app label and launcher icon.' }, { t: 'Build AAB', s: 'flutter build appbundle', d: 'Creates the signed release Android App Bundle (.aab).' }, { t: 'Play Console', s: 'app + listing', d: 'Pay the one-time developer fee, create the app, fill the store listing, content rating, privacy policy.' }, { t: 'Upload + review', s: 'test → production', d: 'Upload the AAB to a testing track, then production; Google reviews and publishes.' }
  ], { gap: 20, h: 80 }));

  add('deploy-ios', 'Publishing to the App Store', '', flowH([
    { t: 'Apple Developer', s: 'paid program', d: 'Enrol in the Apple Developer Program (annual fee). Needs a Mac with Xcode.' }, { t: 'Xcode setup', s: 'bundle id + signing', d: 'Set the Bundle Identifier, team and signing certificates/provisioning profile in Xcode.' }, { t: 'Build IPA', s: 'flutter build ipa', d: 'Creates the release archive for App Store distribution.' }, { t: 'App Store Connect', s: 'record + metadata', d: 'Create the app record: name, screenshots, description, privacy details.' }, { t: 'TestFlight → Review', s: 'submit', d: 'Upload the build, test via TestFlight, then submit for App Review.' }
  ], { gap: 20, h: 80 }));

  add('inheritance', 'Inheritance, abstract class and interface (UML)', 'Hollow arrow = extends, dashed hollow arrow = implements.', (() => {
    const items = [
      cls(30, 10, 200, 'Animal', ['String name', 'void makeSound()']),
      cls(30, 140, 200, 'Dog', ['String breed', '@override makeSound()']),
      { k: 'line', x1: 130, y1: 140, x2: 130, y2: 86, tri: 1 },
      cls(300, 10, 200, '«abstract» Shape', ['String color', 'double calculateArea();']),
      cls(300, 140, 200, 'Circle', ['double radius', '@override calculateArea()']),
      { k: 'line', x1: 400, y1: 140, x2: 400, y2: 86, tri: 1 },
      cls(560, 10, 180, '«interface» Printable', ['void printDetails();']),
      { k: 'line', x1: 500, y1: 180, x2: 600, y2: 70, tri: 1, dash: 1 },
      { k: 'text', x: 380, y: 240, t: 'Circle extends Shape (abstract class) and implements Printable (interface)', a: 'middle' }
    ];
    return { W, H: 252, items };
  })());

  add('model-fitflow', 'Data model: FitFlow (Set A)', '', (() => {
    const items = [
      cls(30, 10, 260, 'Exercise', ['String name', 'int sets', 'bool completed', 'Exercise(this.name, this.sets)']),
      cls(430, 10, 300, 'WorkoutSession', ['DateTime sessionDate', 'int durationMinutes', 'List<Exercise> exercises', '@override String toString()']),
      { k: 'line', x1: 430, y1: 66, x2: 290, y2: 66, arrow: 1, t: '1 .. *' }
    ];
    return { W, H: 150, items };
  })());

  add('model-stockwise', 'Data model: StockWise (Set B)', '', (() => {
    const items = [
      cls(250, 10, 260, '«abstract» Item', ['String id', 'String name', 'int quantity']),
      cls(60, 130, 260, 'Consumable', ['DateTime expiryDate', '@override toString()']),
      cls(440, 130, 260, 'Durable', ['int warrantyMonths']),
      { k: 'line', x1: 330, y1: 130, x2: 360, y2: 100, tri: 1 },
      { k: 'line', x1: 570, y1: 130, x2: 410, y2: 100, tri: 1 }
    ];
    return { W, H: 210, items };
  })());

  add('screens-fitflow', 'Screen flow: FitFlow', '', (() => {
    const items = [
      { k: 'box', x: 10, y: 20, w: 230, h: 90, t: 'Screen 1', s: 'ExerciseLogScreen (Stateful)\nForm + ListView.builder', d: 'Form with name + sets, list of exercises, long-press to mark complete, "End Session" button, Drawer.', c: 1 },
      { k: 'box', x: 520, y: 20, w: 230, h: 90, t: 'Screen 2', s: 'SessionSummaryScreen (Stateless)\nreceives WorkoutSession', d: 'Shows session.toString() and the list of exercises.' },
      { k: 'line', x1: 240, y1: 65, x2: 520, y2: 65, arrow: 1, t: 'Navigator.push(... session)' },
      { k: 'box', x: 10, y: 170, w: 230, h: 60, t: 'Drawer → Screen 3', s: 'StatisticsScreen (Center + Text + Row of Icons)', d: 'ListTile "Statistics" navigates here; second ListTile "User Profile" is static.', c: 2 },
      { k: 'line', x1: 125, y1: 110, x2: 125, y2: 170, arrow: 1 }
    ];
    return { W, H: 244, items };
  })());

  add('screens-stockwise', 'Screen flow: StockWise', '', (() => {
    const items = [
      { k: 'box', x: 10, y: 20, w: 230, h: 90, t: 'Screen 1', s: 'InventoryEntryScreen (Stateful)\nForm + Switch (isConsumable)', d: 'Name (min 3 chars), quantity (>0), switch decides Expiry date vs Warranty months field.', c: 1 },
      { k: 'box', x: 520, y: 20, w: 230, h: 90, t: 'Screen 2', s: 'DetailScreen (Stateless)\nreceives Item', d: 'Column + Card showing the item; uses overridden toString() for Consumable.' },
      { k: 'line', x1: 240, y1: 65, x2: 520, y2: 65, arrow: 1, t: 'validate() → push(item)' },
      { k: 'box', x: 10, y: 170, w: 230, h: 60, t: 'Drawer → Screen 3', s: 'HelpTipsScreen (Wrap / GridView of Text)', d: 'ListTile "Help/Tips" navigates here; second ListTile "Export Data" is static.', c: 2 },
      { k: 'line', x1: 125, y1: 110, x2: 125, y2: 170, arrow: 1 }
    ];
    return { W, H: 244, items };
  })());

  add('monetization', 'App monetization methods', '', tree({
    t: 'Monetization', kids: [
      { t: 'Ads', s: 'AdMob', d: 'Banner, interstitial, rewarded ads. Revenue per impression/click. Free for users.' },
      { t: 'In-app purchase', s: 'consumable / non', d: 'Sell items inside the app: coins (consumable), unlock pro (non-consumable).' },
      { t: 'Subscription', s: 'recurring', d: 'Monthly/yearly payments for ongoing content or service. Predictable revenue.' },
      { t: 'Paid app', s: 'upfront price', d: 'User pays once to download. Hard to get installs without brand.' },
      { t: 'Freemium', s: 'free + pro', d: 'Free basic version, paid premium features.' },
      { t: 'Sponsorship', s: 'affiliate', d: 'Brand partnerships, affiliate links, sponsored content.' }
    ]
  }));

  /* ---------- SVG renderer ---------- */
  const DEFS = `<defs>
    <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker>
    <marker id="tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" fill="var(--panel)" stroke="currentColor" stroke-width="1.5"/></marker></defs>`;
  const CC = ['', 'var(--good)', 'var(--warn)', 'var(--bad)'];

  // shrink a line's font so it fits inside the box (rough width estimate per character)
  const fit = (l, base, perChar, bw) => { const est = l.length * perChar; return bw && est > bw - 14 ? Math.max(8, base * (bw - 14) / est) : 0; };
  function textBlock(cx, cy, t, s, bw, anchor = 'middle') {
    const tl = t ? lines(t) : [], sl = s ? lines(s) : [], all = tl.length + sl.length, lh = 15;
    let y = cy - (all - 1) * lh / 2 + 4, out = '';
    tl.forEach(l => { const f = fit(l, 13, 7.2, bw); out += `<text x="${cx}" y="${y}" text-anchor="${anchor}"${f ? ` style="font-size:${f.toFixed(1)}px"` : ''}>${esc(l)}</text>`; y += lh; });
    sl.forEach(l => { const f = fit(l, 11.5, 6, bw); out += `<text class="sub" x="${cx}" y="${y}" text-anchor="${anchor}"${f ? ` style="font-size:${f.toFixed(1)}px"` : ''}>${esc(l)}</text>`; y += lh; });
    return out;
  }
  function renderSVG(spec) {
    let s = `<svg viewBox="0 0 ${spec.W} ${spec.H}" role="img" style="color:var(--muted)">${DEFS}`;
    spec.items.forEach((it, i) => {
      if (it.k === 'line') {
        const stroke = `class="dline"${it.dash ? ' stroke-dasharray="6 5"' : ''}`;
        const mk = it.arrow ? ' marker-end="url(#ah)"' : it.tri ? ' marker-end="url(#tri)"' : '';
        s += `<line ${stroke} x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}"${mk}/>`;
        if (it.t) s += `<text class="dlabel" x="${(it.x1 + it.x2) / 2 + (it.x1 === it.x2 ? 8 : 0)}" y="${(it.y1 + it.y2) / 2 - (it.x1 === it.x2 ? 0 : 6)}" text-anchor="${it.x1 === it.x2 ? 'start' : 'middle'}">${esc(it.t)}</text>`;
      } else if (it.k === 'text') {
        s += `<text class="dlabel" x="${it.x}" y="${it.y}" text-anchor="${it.a || 'start'}">${esc(it.t)}</text>`;
      } else if (it.k === 'cls') {
        const rows = it.m.length, h = 30 + rows * 18 + 6;
        it.h = h;
        s += `<g><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${h}" rx="6" fill="var(--panel)" stroke="var(--brand)" stroke-width="1.6"/>
          <line x1="${it.x}" y1="${it.y + 28}" x2="${it.x + it.w}" y2="${it.y + 28}" stroke="var(--brand)" stroke-width="1.2"/>
          <text x="${it.x + it.w / 2}" y="${it.y + 19}" text-anchor="middle" style="font:700 13px var(--sans);fill:var(--ink)">${esc(it.t)}</text>` +
          it.m.map((m, j) => `<text x="${it.x + 10}" y="${it.y + 46 + j * 18}" style="font:12px var(--mono);fill:var(--ink)">${esc(m)}</text>`).join('') + '</g>';
      } else if (it.k === 'box') {
        const st = CC[it.c || 0] ? ` style="--accent:${CC[it.c]}"` : '';
        if (it.ghost) { s += `<g class="dn ghost" data-i="${i}"><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="${it.t ? 8 : 4}" style="fill:transparent;stroke:transparent"/></g>`; return; }
        s += `<g class="dn" data-i="${i}"${st}><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="9"${CC[it.c] ? ` style="stroke:${CC[it.c]}"` : ''}/>${textBlock(it.x + it.w / 2, it.y + it.h / 2, it.t, it.s, it.w)}</g>`;
      }
    });
    return s + '</svg>';
  }

  /* ---------- Navigator stack (interactive DOM demo) ---------- */
  function navDemo(el) {
    const pages = ['Details', 'Edit', 'Settings'];
    let stack = ['Home'], n = 0;
    el.innerHTML = `<div class="nav-demo"><div><div class="small muted" style="margin-bottom:4px">Navigator stack (top = visible screen)</div><div class="stack"></div></div>
      <div style="flex:1;min-width:230px"><div class="row" style="margin-bottom:8px">
        <button class="btn sm primary" data-a="push">push(MaterialPageRoute)</button><button class="btn sm" data-a="pop">pop()</button>
        <button class="btn sm" data-a="rep">pushReplacement</button><button class="btn sm" data-a="until">popUntil(home)</button></div>
        <pre class="code" data-lang="dart" style="margin:0"><code class="last">// press a button</code></pre><div class="dnote small"></div></div></div>`;
    const st = el.querySelector('.stack'), code = el.querySelector('.last'), note = el.querySelector('.dnote');
    const draw = (c, d) => {
      st.innerHTML = stack.map((p, i) => `<div class="page${i === stack.length - 1 ? ' top' : ''}">${p}</div>`).join('');
      if (c) code.textContent = c; if (d) note.textContent = d;
    };
    el.addEventListener('click', e => {
      const a = e.target.dataset && e.target.dataset.a; if (!a) return;
      if (a === 'push') { const p = pages[n++ % 3]; stack.push(p); draw(`Navigator.push(\n  context,\n  MaterialPageRoute(builder: (_) => ${p}Screen()),\n);`, 'push adds a new screen on TOP of the stack. The old screen stays underneath (back button returns to it).'); }
      if (a === 'pop') { if (stack.length > 1) { stack.pop(); draw('Navigator.pop(context);', 'pop removes the top screen and reveals the one below. You cannot pop the last (home) route.'); } else draw(null, 'Home is the only route, so there is nothing to pop.'); }
      if (a === 'rep') { if (stack.length > 0) { stack[stack.length - 1] = pages[n++ % 3]; draw('Navigator.pushReplacement(\n  context,\n  MaterialPageRoute(builder: (_) => NewScreen()),\n);', 'pushReplacement swaps the current screen for a new one – the old one is destroyed so Back will not return to it (e.g. login → home).'); } }
      if (a === 'until') { stack = ['Home']; draw("Navigator.popUntil(context, ModalRoute.withName('/'));", 'popUntil pops screens repeatedly until the predicate is true – here, back to the home route.'); }
      code.parentNode.dataset.done = ''; window.FP.enhance(code.parentNode.parentNode);
    });
    draw();
  }
  D['navstack'] = { title: 'Navigator stack (interactive)', cap: 'Stack = last in, first out.', custom: navDemo };

  /* ---------- mounting ---------- */
  // Trim empty horizontal space around the drawing so narrow diagrams stay large on phones.
  function cropSVG(svg) {
    if (!svg) return;
    const vb = svg.viewBox.baseVal; let b;
    try { b = svg.getBBox(); } catch (e) { return; }
    if (!b || !b.width) return; // hidden when mounted: keep full canvas
    const pad = 10, x = Math.max(vb.x, b.x - pad), w = Math.min(vb.x + vb.width, b.x + b.width + pad) - x;
    if (w < vb.width - 20) svg.setAttribute('viewBox', `${x} ${vb.y} ${w} ${vb.height}`);
    svg.style.setProperty('--dw', Math.round(w < vb.width - 20 ? w : vb.width));
  }

  function mount(root) {
    root.querySelectorAll('.diagram[data-key]').forEach(el => {
      if (el.dataset.ready) return; el.dataset.ready = 1;
      const d = D[el.dataset.key];
      if (!d) { el.textContent = 'diagram not found: ' + el.dataset.key; return; }
      el.innerHTML = `<strong>${esc(d.title)}</strong>`;
      const holder = document.createElement('div'); el.appendChild(holder);
      if (d.custom) { d.custom(holder); } else {
        holder.className = 'dscroll';
        holder.innerHTML = renderSVG(d.spec);
        cropSVG(holder.querySelector('svg'));
        const note = document.createElement('div'); note.className = 'dnote muted'; note.textContent = 'Click a box to see what it does.'; el.appendChild(note);
        holder.querySelectorAll('.dn').forEach(g => g.addEventListener('click', () => {
          const it = d.spec.items[+g.dataset.i]; holder.querySelectorAll('.dn').forEach(x => x.classList.remove('on')); g.classList.add('on');
          note.className = 'dnote'; note.textContent = it.d || (it.t + (it.s ? ' — ' + it.s.replace(/\n/g, ' ') : ''));
        }));
      }
      if (d.cap) { const c = document.createElement('div'); c.className = 'dcap'; c.textContent = d.cap; el.appendChild(c); }
    });
  }

  window.Diagrams = { mount, list: () => Object.keys(D).map(k => ({ key: k, title: D[k].title })) };
})();
