import 'package:flutter/material.dart';
import '../services/api_service.dart';

class PaymentScreen extends StatelessWidget {
  final String batchId;
  const PaymentScreen({super.key, required this.batchId});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Escrow Status')),
      body: FutureBuilder(
        future: ApiService.getBatch(batchId),
        builder: (context, snapshot) {
          if (!snapshot.hasData) return const Center(child: CircularProgressIndicator());
          final batch = snapshot.data as Map<String, dynamic>;
          
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Icon(Icons.account_balance, size: 80, color: Colors.emerald),
                const SizedBox(height: 24),
                Text('Batch: $batchId', style: const TextStyle(fontSize: 18)),
                Text('Status: ${batch['status']}', style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
                const SizedBox(height: 32),
                const Card(
                  margin: EdgeInsets.all(32),
                  child: Padding(
                    padding: EdgeInsets.all(24),
                    child: Column(
                      children: [
                        Text('Escrow Balance', style: TextStyle(color: Colors.grey)),
                        Text('1,500 ZMW', style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold, color: Colors.emerald)),
                      ],
                    ),
                  ),
                )
              ],
            ),
          );
        },
      ),
    );
  }
}
