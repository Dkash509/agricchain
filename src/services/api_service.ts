const BASE_URL = '/api';

export interface Batch {
  batchId: string;
  farmer: string;
  cropType: string;
  quantity: number;
  location: string;
  photoUrl: string;
  status: string;
  createdAt: string;
  verifiedByBuyer: boolean;
  confirmedByExporter: boolean;
}

export const apiService = {
  async registerProduce(data: any) {
    const response = await fetch(`${BASE_URL}/produce/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async getBatch(batchId: string) {
    const response = await fetch(`${BASE_URL}/produce/${batchId}`);
    return response.json();
  },

  async getAllBatches() {
    const response = await fetch(`${BASE_URL}/batches`);
    return response.json();
  },

  async approveQuality(batchId: string, buyer: string) {
    const response = await fetch(`${BASE_URL}/verify/approve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ batchId, buyer }),
    });
    return response.json();
  },

  async confirmExport(batchId: string, exporter: string) {
    const response = await fetch(`${BASE_URL}/verify/confirm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ batchId, exporter }),
    });
    return response.json();
  },

  async depositPayment(batchId: string, amount: number, buyer: string) {
    const response = await fetch(`${BASE_URL}/payment/deposit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ batchId, amount, buyer }),
    });
    return response.json();
  },

  async getPaymentStatus(batchId: string) {
    const response = await fetch(`${BASE_URL}/payment/${batchId}`);
    return response.json();
  },
};
