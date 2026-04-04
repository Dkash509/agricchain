import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  // Update this to your deployed App URL
  static const String baseUrl = 'https://ais-dev-7jrxlps6xflbg5j6gkg3z2-145992922077.europe-west2.run.app/api';

  static Future<List<dynamic>> getAllBatches() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/batches'))
          .timeout(const Duration(seconds: 10));
      if (response.statusCode == 200) {
        return json.decode(response.body);
      }
      return [];
    } catch (e) {
      print('Error fetching batches: $e');
      return [];
    }
  }

  static Future<Map<String, dynamic>> registerProduce(Map<String, dynamic> data) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/produce/register'),
        headers: {'Content-Type': 'application/json'},
        body: json.encode(data),
      ).timeout(const Duration(seconds: 10));
      
      if (response.statusCode == 200) {
        return json.decode(response.body);
      } else {
        throw Exception('Server error: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  static Future<Map<String, dynamic>> getBatch(String batchId) async {
    final response = await http.get(Uri.parse('$baseUrl/produce/$batchId'));
    return json.decode(response.body);
  }

  static Future<void> approveQuality(String batchId, String buyer) async {
    await http.post(
      Uri.parse('$baseUrl/verify/approve'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({'batchId': batchId, 'buyer': buyer}),
    );
  }

  static Future<void> confirmExport(String batchId, String exporter) async {
    await http.post(
      Uri.parse('$baseUrl/verify/confirm'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({'batchId': batchId, 'exporter': exporter}),
    );
  }

  static Future<void> depositPayment(String batchId, double amount, String buyer) async {
    await http.post(
      Uri.parse('$baseUrl/payment/deposit'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({'batchId': batchId, 'amount': amount, 'buyer': buyer}),
    );
  }
}
