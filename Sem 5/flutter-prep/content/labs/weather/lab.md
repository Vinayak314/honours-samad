title: Weather App
kind: app
source: Mid-sem Set A, Q2 (15 marks)
minutes: 30
order: 3

# Brief

Design a Flutter app that simulates a simple weather forecast: view weather for different cities, a 5-day forecast, and toggle between Celsius and Fahrenheit.

- `Scaffold` base; `AppBar` titled **"Weather App"**.
- **City selection:** a `DropdownButton` (New York, London, Tokyo, Mumbai). Selecting a city updates the current conditions and forecast with dummy data for that city.
- **Current weather:** a `Card` with temperature (depends on C/F), condition text (Sunny, Cloudy, Rainy) and a weather icon.
- **Forecast:** below it a **horizontal `ListView`** of 5 days; each item has day name, icon and temperature. Static data that changes with the city.
- **Unit toggle:** a `FloatingActionButton` toggles Celsius ↔ Fahrenheit using a stateful boolean `isCelsius`; both the card and the forecast update.

# Requirements

- Scaffold with AppBar titled "Weather App" (1)
- Stateful widget with a boolean isCelsius and a selected city variable (2)
- DropdownButton with the four cities and setState in onChanged (3)
- Dummy data per city (Map or similar) that changes with the selection (2)
- Card showing temperature, condition and icon (2)
- Horizontal ListView with 5 forecast items (day, icon, temp) (3)
- FloatingActionButton toggles isCelsius with setState (1)
- Correct Fahrenheit conversion applied to card AND forecast (1)

# Blanks

- const Map<String, CityWeather>
- bool isCelsius
- c * 9 / 5 + 32
- Scaffold
- DropdownButton<String>
- DropdownMenuItem
- setState
- Card
- scrollDirection: Axis.horizontal
- FloatingActionButton
- isCelsius = !isCelsius

# Walkthrough

## STEP 0

Shell: import, `main`, `MaterialApp(home: WeatherScreen())`.

## STEP 1

"Dummy data" is easiest as two small classes plus a `Map<String, CityWeather>` keyed by city name. Selecting a city is then just `weatherData[_city]!`. Temperatures are stored in Celsius only; Fahrenheit is **computed** when displaying – never store two copies.

## STEP 2

Two pieces of state: the selected city (`String`) and the unit flag `isCelsius`. The helper `_temp(int c)` is used by both the card and every forecast item, so one toggle updates everything after `setState`. Formula: F = C × 9/5 + 32.

## STEP 3

`DropdownButton<String>` needs `value`, `items` (a list of `DropdownMenuItem`) and `onChanged` (call `setState` to store the new city). The current weather is a `Card`. The forecast is a `ListView.builder` with `scrollDirection: Axis.horizontal` – and a **fixed height** (`SizedBox(height: ...)`) because a horizontal list inside a `Column` has unbounded height otherwise. The `FloatingActionButton` sits in the Scaffold's `floatingActionButton` slot and flips the boolean.
