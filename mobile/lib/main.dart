import 'package:flutter/material.dart';
import 'screens/login_screen.dart';

void main() {
  runApp(const AgriChainApp());
}

class AgriChainApp extends StatelessWidget {
  const AgriChainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'AgriChain',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF059669), // Emerald 600
          primary: const Color(0xFF059669),
          surface: const Color(0xFFF0FDF4), // Emerald 50
        ),
        fontFamily: 'Inter',
      ),
      home: const LoginScreen(),
    );
  }
}
