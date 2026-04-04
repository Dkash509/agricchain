import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../widgets/qr_code_widget.dart';
import '../widgets/status_badge.dart';

class TrackingScreen extends StatefulWidget {
  const TrackingScreen({super.key});

  @override
  State<TrackingScreen> createState() => _TrackingScreenState();
}

class _TrackingScreenState extends State<TrackingScreen> {
  final TextEditingController _controller = TextEditingController();
  Map<String, dynamic>? batch;
  bool loading = false;

  void _search() async {
    setState(() => loading = true);
    final data = await ApiService.getBatch(_controller.text);
    setState(() {
      batch = data.containsKey('error') ? null : data;
      loading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Track Produce')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            TextField(
              controller: _controller,
              decoration: InputDecoration(
                hintText: 'Enter Batch ID...',
                suffixIcon: IconButton(onPressed: _search, icon: const Icon(Icons.search)),
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(16)),
              ),
            ),
            const SizedBox(height: 32),
            if (loading) const CircularProgressIndicator(),
            if (batch != null) ...[
              QrCodeWidget(data: batch!['batchId']),
              const SizedBox(height: 24),
              Text(batch!['cropType'], style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
              StatusBadge(status: batch!['status']),
              const SizedBox(height: 16),
              _buildInfoRow('Farmer', batch!['farmer']),
              _buildInfoRow('Quantity', '${batch!['quantity']} KG'),
              _buildInfoRow('Location', batch!['location']),
            ]
          ],
        ),
      ),
    );
  }

  Widget _buildInfoRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(color: Colors.grey)),
          Text(value, style: const TextStyle(fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }
}
