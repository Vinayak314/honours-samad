title: StockWise – Digital Inventory Manager
kind: app
source: End-sem Set B, Q3 (20 marks)
minutes: 40
order: 2

# Brief

Design and develop a multi-screen Flutter app named **"StockWise"** to manage product inventory, emphasising **Data Modelling (OOP) and Data Entry (Forms)**.

:::diagram model-stockwise

:::diagram screens-stockwise

- **Dart OOP:** abstract class `Item` (id `String`, name `String`, quantity `int`). Two concrete subclasses: `Consumable` (adds `expiryDate` `DateTime`) and `Durable` (adds `warrantyMonths` `int`). Override `toString()` in `Consumable` to return name, quantity and a clearly formatted expiry date.
- **Screen 1 (Stateful):** a `Form` with `TextFormField`s: Product Name (required, min 3 characters), Quantity (integer > 0). A `Switch`/`Checkbox` "Is Consumable?": if checked show an Expiry Date field (date picker or text with validation) used to create a `Consumable`; if unchecked show a Warranty Months field (integer) to create a `Durable`. On successful validation instantiate the right object and navigate to Screen 2 passing it.
- **Screen 2 (Stateless):** receives the `Item` via the constructor; shows details in a `Column` separated visually with `Container`/`Card`; show the `Consumable`'s overridden `toString()` if applicable.
- **Drawer on Screen 1:** two `ListTile`s: one to Screen 3 (Help/Tips), one static "Export Data". **Screen 3:** a layout widget (`Wrap` or `GridView`) showing several static `Text` widgets with inventory advice.

# Requirements

- Abstract class Item with id, name, quantity (2)
- Consumable and Durable extend Item with their own property (2)
- toString() overridden in Consumable with name, quantity and formatted expiry date (1)
- Screen 1 is Stateful and uses a Form with a GlobalKey<FormState> (2)
- Name validator: required and minimum 3 characters (1)
- Quantity validator: integer greater than 0 (1)
- Switch/Checkbox "Is Consumable?" with setState (1)
- Conditional field: expiry date if consumable, else warranty months (2)
- On valid form create the right subclass and Navigator.push it (2)
- Screen 2 Stateless, takes Item through the constructor, Column + Card/Container, shows toString() (2)
- Drawer with two ListTiles, one navigating to Screen 3 (2)
- Screen 3 uses Wrap or GridView with static Text widgets (2)

# Blanks

- abstract class Item
- extends Item
- required super.id
- @override
- padLeft
- GlobalKey<FormState>
- _formKey.currentState!.validate()
- DateTime.parse
- Navigator.push
- Drawer
- SwitchListTile
- setState
- if (_isConsumable)
- DateTime.tryParse
- it is Durable
- it is Consumable
- Wrap

# Walkthrough

## STEP 0

Same shell as every exam app: import, `main()`, `MaterialApp` with `home` = Screen 1.

## STEP 1

`abstract class Item` cannot be instantiated; it holds the shared fields. Subclasses use `extends Item` and forward the shared fields to the parent with **`required super.id`** (the modern super-parameter shorthand). The older style is `: super(id: id, name: name, quantity: quantity)`. Only `Consumable` overrides `toString()`.

## STEP 2

State for the form: a `GlobalKey<FormState>`, a controller for each field and a `bool _isConsumable`. In `_submit`: if `validate()` fails, return. Otherwise create either `Consumable` or `Durable` (the declared type is the **parent** `Item` – polymorphism!) and push Screen 2 passing it through the constructor.

## STEP 3

The only new idea compared with FitFlow is the **conditional field**. A `SwitchListTile` calls `setState` to flip `_isConsumable`; inside the `Column` children list, `if (_isConsumable) TextFormField(...) else TextFormField(...)` shows one field or the other. Because the hidden field is not in the tree, its validator does not run – so it cannot block the form.

## STEP 4

Screen 2 receives an `Item`. To access `warrantyMonths` you need the object promoted to `Durable`; with a field you must copy to a local variable first (`final it = item;`), then `if (it is Durable)`. `it.toString()` on a `Consumable` calls the overridden version at runtime.

## STEP 5

`Wrap` lays its children in a row and wraps to the next line when there is no space – ideal for tips/chips. `GridView.count` works too.
