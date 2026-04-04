import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../widgets/status_badge.dart';

class ExporterDashboard extends StatefulWidget {
  final String address;
  const ExporterDashboard({super.key, required this.address});

  @override
  State<ExporterDashboard> createState() => _ExporterDashboardState();
}

class _ExporterDashboardState extends State<ExporterDashboard> {
  List<dynamic> batches = [];

  @override
  void initState() {
    super.initState();
    _loadBatches();
  }

  Future<void> _loadBatches() async {
    final data = await ApiService.getAllBatches();
    setState(() {
      batches = data.where((b) => b['verifiedByBuyer'] == true).toList();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Exporter Dashboard')),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: batches.length,
        itemBuilder: (context, index) {
          final batch = batches[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 16),
            child: ListTile(
              title: Text(batch['cropType'], style: const TextStyle(fontWeight: FontWeight.bold)),
              subtitle: Text('Batch: ${batch['batchId']}'),
              trailing: StatusBadge(status: batch['status']),
              onTap: batch['confirmedByExporter'] ? null : () async {
                await ApiService.confirmExport(batch['batchId'], widget.address);
                _loadBatches();
              },
            ),
          );
        },
      ),
    );
  }
}
