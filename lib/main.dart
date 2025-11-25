import 'package:flutter/material.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:tap_on/Home%20page.dart';
import 'package:tap_on/User_Home/LaunchPage.dart';
import 'package:tap_on/constants.dart';

void main() async {
  await dotenv.load(fileName: ".env");
  runApp(const InitialScreen());
}

class InitialScreen extends StatefulWidget {
  const InitialScreen({super.key});

  @override
  State<InitialScreen> createState() => _InitialScreenState();
}

class _InitialScreenState extends State<InitialScreen> {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: appName,
      debugShowCheckedModeBanner: false,
      home: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(
            maxWidth: 430, // 📱 Mobile device width
          ),
          child: const HomePage(), 
          // If you want LaunchPage instead:
          // child: const LaunchPage(),
        ),
      ),
    );
  }
}
