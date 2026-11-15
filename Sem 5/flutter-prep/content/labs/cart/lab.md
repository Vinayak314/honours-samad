title: Shopping Cart App
kind: app
source: Mid-sem Set B, Q2 (15 marks)
minutes: 30
order: 4

# Brief

Simulate a basic Shopping Cart with product browsing, cart updates and checkout actions.

- **Scaffold & AppBar:** title **"Shopping Cart"**; a cart icon showing the number of items; the count updates when items are added or cleared.
- **Product grid:** `GridView.builder`; each product card has an image, a `Text` for the name, a `Text` for the price and an `ElevatedButton` "Add to Cart".
- **Long press → details:** a `showModalBottomSheet` with image, name, price, a short description and an "Add to Cart" button.
- **Bottom section:** a `Row` of two buttons – "Checkout" (print a message in the console) and "Clear Cart" (reset the count) – inside `Expanded` widgets so they share the width equally.

# Requirements

- Scaffold + AppBar titled "Shopping Cart" with a cart icon (1)
- Cart count shown on the icon and updated with setState (2)
- Product class / data list (1)
- GridView.builder with 2 columns inside Expanded (3)
- Product card with image/icon, name, price and Add to Cart ElevatedButton (2)
- onLongPress (GestureDetector) opens showModalBottomSheet (2)
- Bottom sheet has image, name, price, description and an Add to Cart button (2)
- Row with two Expanded buttons: Checkout prints, Clear Cart resets (2)

# Blanks

- Product(this.name
- setState
- showModalBottomSheet
- Navigator.pop
- Badge
- GridView.builder
- SliverGridDelegateWithFixedCrossAxisCount
- onLongPress
- Row
- Expanded
- debugPrint

# Walkthrough

## STEP 0

Shell: import, `main`, `MaterialApp`.

## STEP 1

A tiny `Product` class with `const` constructor and a `const` list of products. In the real exam you may use `Image.asset('assets/x.png')` or `Image.network(url)`; an `Icon` is a safe stand-in that always works.

## STEP 2

One piece of state: `_cartCount`. All three actions (grid button, sheet button, Clear) change it through `setState`, so the AppBar badge always matches.

## STEP 3

`showModalBottomSheet(context: context, builder: (ctx) => ...)` slides a sheet up from the bottom. Use `Column(mainAxisSize: MainAxisSize.min)` so the sheet is only as tall as its content. Close it with `Navigator.pop(ctx)` – a sheet is a route on the Navigator stack.

## STEP 4

The body is a `Column`: `Expanded(GridView.builder(...))` takes all remaining height, and the bottom `Row` is fixed-height. `SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2)` makes two columns. Wrapping each card in `GestureDetector(onLongPress: ...)` adds the long-press behaviour. The two bottom buttons are each wrapped in `Expanded` so they split the row equally.
