import 'package:flutter/material.dart';

void main() => runApp(const WeatherApp());

class WeatherApp extends StatelessWidget {
  const WeatherApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: WeatherScreen());
  }
}

// TODO: simple data classes: DayForecast(day, icon, tempC) and CityWeather(currentC, condition, icon, forecast)
// TODO: a Map<String, CityWeather> with dummy data for New York, London, Tokyo, Mumbai

class WeatherScreen extends StatefulWidget {
  const WeatherScreen({super.key});

  @override
  State<WeatherScreen> createState() => _WeatherScreenState();
}

class _WeatherScreenState extends State<WeatherScreen> {
  // TODO: String _city and bool isCelsius

  // TODO: String _temp(int c)  -> converts to Fahrenheit when isCelsius is false

  @override
  Widget build(BuildContext context) {
    // TODO: Scaffold
    //   appBar: title 'Weather App'
    //   body: Column [
    //     DropdownButton<String>  (setState on change)
    //     Card with temperature + condition + icon
    //     horizontal ListView (scrollDirection: Axis.horizontal) of 5 forecast items
    //   ]
    //   floatingActionButton: toggles isCelsius with setState
    return const Scaffold();
  }
}
