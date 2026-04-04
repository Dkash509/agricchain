import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../widgets/status_badge.dart';

class FarmerDashboard extends StatefulWidget {
  final String address;
  const FarmerDashboard({super.key, required this.address});

  @override
  State<FarmerDashboard> createState() => _FarmerDashboardState();
}

class _FarmerDashboardState extends State<FarmerDashboard> {
  List<dynamic> batches = [];

  @override
  void initState() {
    super.initState();
    _loadBatches();
  }

  Future<void> _loadBatches() async {
    final data = await ApiService.getAllBatches();
    setState(() {
      batches = data.where((b) => b['farmer'] == widget.address).toList();
    });
  }

  void _showAddDialog() {
    String cropType = 'Maize';
    String quantity = '';
    
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(32))),
      builder: (context) => Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom, left: 32, right: 32, top: 32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Register New Batch', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            const SizedBox(height: 24),
            DropdownButtonFormField<String>(
              value: cropType,
              items: ['Maize', 'Soybeans', 'Wheat', 'Tobacco'].map((c) => DropdownMenuItem(value: c, child: Text(c))).toList(),
              onChanged: (v) => cropType = v!,
              decoration: const InputDecoration(labelText: 'Crop Type'),
            ),
            const SizedBox(height: 16),
            TextField(
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'Quantity (KG)'),
              onChanged: (v) => quantity = v,
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () async {
                  if (quantity.isEmpty) return;
                  
                  try {
                    // Show loading
                    showDialog(
                      context: context,
                      barrierDismissible: false,
                      builder: (context) => const Center(child: CircularProgressIndicator()),
                    );

                    await ApiService.registerProduce({
                      'farmer': widget.address,
                      'cropType': cropType,
                      'quantity': int.parse(quantity),
                      'location': 'Lusaka, Zambia',
                      'photoUrl': 'https://picsum.photos/seed/maize/400/300'
                    });

                    Navigator.pop(context); // Close loading
                    Navigator.pop(context); // Close sheet
                    _loadBatches();
                    
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text('Batch registered successfully!')),
                    );
                  } catch (e) {
                    Navigator.pop(context); // Close loading
                    showDialog(
                      context: context,
                      builder: (context) => AlertDialog(
                        title: const Text('Error'),
                        content: Text('Failed to register batch: $e'),
                        actions: [
                          TextButton(onPressed: () => Navigator.pop(context), child: const Text('OK'))
                        ],
                      ),
                    );
                  }
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF059669),
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                ),
                child: const Text('Submit to Blockchain'),
              ),
            ),
            const SizedBox(height: 32),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Farmer Dashboard'),
        actions: [
          IconButton(onPressed: () => Navigator.pop(context), icon: const Icon(Icons.logout))
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _showAddDialog,
        backgroundColor: const Color(0xFF059669),
        child: const Icon(Icons.add, color: Colors.white),
      ),
      body: RefreshIndicator(
        onRefresh: _loadBatches,
        child: ListView.builder(
          padding: const EdgeInsets.all(16),
          itemCount: batches.length,
          itemBuilder: (context, index) {
            final batch = batches[index];
            return Card(
              margin: const EdgeInsets.only(bottom: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              child: ListTile(
                leading: ClipRRect(
                  borderRadius: BorderRadius.circular(8),
                  child: Image.network(batch['photoUrl'], width: 50, height: 50, fit: BoxFit.cover),
                ),
                title: Text(batch['cropType'], style: const TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text('${batch['quantity']} KG • ${batch['batchId']}'),
                trailing: StatusBadge(status: batch['status']),
              ),
            );
          },
        ),
      ),
    );
  }
}
