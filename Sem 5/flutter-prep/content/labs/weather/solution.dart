// STEP 0: Imports and entry point
import 'package:flutter/material.dart';

void main() => runApp(const WeatherApp());

class WeatherApp extends StatelessWidget {
  const WeatherApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: WeatherScreen());
  }
}

// STEP 1: Dummy data model
class DayForecast {
  final String day;
  final String icon;
  final int tempC;

  const DayForecast(this.day, this.icon, this.tempC);
}

class CityWeather {
  final int currentC;
  final String condition;
  final String icon;
  final List<DayForecast> forecast;

  const CityWeather(this.currentC, this.condition, this.icon, this.forecast);
}

const Map<String, CityWeather> weatherData = {
  'New York': CityWeather(18, 'Cloudy', '☁️', [
    DayForecast('Mon', '☁️', 18),
    DayForecast('Tue', '🌧️', 15),
    DayForecast('Wed', '☀️', 20),
    DayForecast('Thu', '☁️', 17),
    DayForecast('Fri', '🌧️', 14),
  ]),
  'London': CityWeather(12, 'Rainy', '🌧️', [
    DayForecast('Mon', '🌧️', 12),
    DayForecast('Tue', '🌧️', 11),
    DayForecast('Wed', '☁️', 13),
    DayForecast('Thu', '☀️', 15),
    DayForecast('Fri', '☁️', 12),
  ]),
  'Tokyo': CityWeather(24, 'Sunny', '☀️', [
    DayForecast('Mon', '☀️', 24),
    DayForecast('Tue', '☀️', 26),
    DayForecast('Wed', '☁️', 23),
    DayForecast('Thu', '🌧️', 21),
    DayForecast('Fri', '☀️', 25),
  ]),
  'Mumbai': CityWeather(31, 'Sunny', '☀️', [
    DayForecast('Mon', '☀️', 31),
    DayForecast('Tue', '☁️', 30),
    DayForecast('Wed', '🌧️', 28),
    DayForecast('Thu', '🌧️', 27),
    DayForecast('Fri', '☀️', 32),
  ]),
};

// STEP 2: State - selected city and the Celsius toggle
class WeatherScreen extends StatefulWidget {
  const WeatherScreen({super.key});

  @override
  State<WeatherScreen> createState() => _WeatherScreenState();
}

class _WeatherScreenState extends State<WeatherScreen> {
  String _city = 'New York';
  bool isCelsius = true;

  String _temp(int c) {
    if (isCelsius) return '$c°C';
    final f = (c * 9 / 5 + 32).round();
    return '$f°F';
  }

  // STEP 3: The UI
  @override
  Widget build(BuildContext context) {
    final data = weatherData[_city]!;

    return Scaffold(
      appBar: AppBar(title: const Text('Weather App')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            DropdownButton<String>(
              value: _city,
              isExpanded: true,
              items: weatherData.keys
                  .map((c) => DropdownMenuItem(value: c, child: Text(c)))
                  .toList(),
              onChanged: (value) {
                setState(() {
                  _city = value!;
                });
              },
            ),
            const SizedBox(height: 16),
            Card(
              elevation: 4,
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(_temp(data.currentC),
                            style: const TextStyle(
                                fontSize: 44, fontWeight: FontWeight.bold)),
                        Text(data.condition, style: const TextStyle(fontSize: 20)),
                      ],
                    ),
                    Text(data.icon, style: const TextStyle(fontSize: 64)),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 20),
            const Text('5-Day Forecast', style: TextStyle(fontSize: 18)),
            const SizedBox(height: 8),
            SizedBox(
              height: 130,
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                itemCount: data.forecast.length,
                itemBuilder: (context, i) {
                  final d = data.forecast[i];
                  return Card(
                    child: Container(
                      width: 90,
                      padding: const EdgeInsets.all(8),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(d.day),
                          Text(d.icon, style: const TextStyle(fontSize: 30)),
                          Text(_temp(d.tempC)),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          setState(() {
            isCelsius = !isCelsius;
          });
        },
        child: Text(isCelsius ? '°F' : '°C'),
      ),
    );
  }
}
