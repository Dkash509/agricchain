import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../widgets/status_badge.dart';

class BuyerDashboard extends StatefulWidget {
  final String address;
  const BuyerDashboard({super.key, required this.address});

  @override
  State<BuyerDashboard> createState() => _BuyerDashboardState();
}

class _BuyerDashboardState extends State<BuyerDashboard> {
  List<dynamic> batches = [];

  @override
  void initState() {
    super.initState();
    _loadBatches();
  }

  Future<void> _loadBatches() async {
    final data = await ApiService.getAllBatches();
    setState(() {
      batches = data;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Buyer Dashboard')),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: batches.length,
        itemBuilder: (context, index) {
          final batch = batches[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 16),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.between,
                    children: [
                      Text(batch['cropType'], style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                      StatusBadge(status: batch['status']),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text('Farmer: ${batch['farmer']}', style: const TextStyle(fontSize: 12, color: Colors.grey)),
                  Text('Quantity: ${batch['quantity']} KG', style: const TextStyle(fontWeight: FontWeight.w500)),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      if (!batch['verifiedByBuyer'])
                        Expanded(
                          child: ElevatedButton.icon(
                            onPressed: () async {
                              await ApiService.approveQuality(batch['batchId'], widget.address);
                              _loadBatches();
                            },
                            icon: const Icon(Icons.check_circle),
                            label: const Text('Approve'),
                          ),
                        ),
                      const SizedBox(width: 8),
                      if (batch['status'] != 'Paid (Escrow)')
                        Expanded(
                          child: OutlinedButton.icon(
                            onPressed: () async {
                              await ApiService.depositPayment(batch['batchId'], 1500, widget.address);
                              _loadBatches();
                            },
                            icon: const Icon(Icons.account_balance_wallet),
                            label: const Text('Escrow'),
                          ),
                        ),
                    ],
                  )
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
