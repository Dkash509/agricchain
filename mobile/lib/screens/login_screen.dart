import 'package:flutter/material.dart';
import 'farmer_dashboard.dart';
import 'buyer_dashboard.dart';
import 'exporter_dashboard.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final TextEditingController _addressController = TextEditingController(text: '0x71C765...d897');

  void _login(String role) {
    Widget nextScreen;
    switch (role) {
      case 'Farmer': nextScreen = FarmerDashboard(address: _addressController.text); break;
      case 'Buyer': nextScreen = BuyerDashboard(address: _addressController.text); break;
      case 'Exporter': nextScreen = ExporterDashboard(address: _addressController.text); break;
      default: return;
    }
    Navigator.pushReplacement(context, MaterialPageRoute(builder: (context) => nextScreen));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF0FDF4),
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(32),
          child: Container(
            padding: const EdgeInsets.all(32),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(32),
              boxShadow: [
                BoxShadow(
                  color: Colors.emerald.withOpacity(0.1),
                  blurRadius: 20,
                  offset: const Offset(0, 10),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: const Color(0xFF059669),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: const Icon(Icons.inventory_2, color: Colors.white, size: 32),
                ),
                const SizedBox(height: 16),
                const Text(
                  'AgriChain',
                  style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: Color(0xFF064E3B)),
                ),
                const Text(
                  'Blockchain Supply Chain',
                  style: TextStyle(color: Color(0xFF059669)),
                ),
                const SizedBox(height: 32),
                TextField(
                  controller: _addressController,
                  decoration: InputDecoration(
                    labelText: 'Wallet Address',
                    filled: true,
                    fillColor: const Color(0xFFF0FDF4),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide.none,
                    ),
                  ),
                ),
                const SizedBox(height: 24),
                _buildLoginButton('Login as Farmer', () => _login('Farmer'), true),
                const SizedBox(height: 12),
                _buildLoginButton('Login as Buyer', () => _login('Buyer'), false),
                const SizedBox(height: 12),
                _buildLoginButton('Login as Exporter', () => _login('Exporter'), false),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildLoginButton(String text, VoidCallback onPressed, bool primary) {
    return SizedBox(
      width: double.infinity,
      child: ElevatedButton(
        onPressed: onPressed,
        style: ElevatedButton.styleFrom(
          backgroundColor: primary ? const Color(0xFF059669) : Colors.white,
          foregroundColor: primary ? Colors.white : const Color(0xFF059669),
          padding: const EdgeInsets.symmetric(vertical: 16),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: primary ? BorderSide.none : const BorderSide(color: Color(0xFF059669), width: 2),
          ),
          elevation: primary ? 4 : 0,
        ),
        child: Text(text, style: const TextStyle(fontWeight: FontWeight.bold)),
      ),
    );
  }
}
