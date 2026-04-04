import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
  app.use(express.json());

  // Logging middleware
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

  // Mock Blockchain State
  let batches: any[] = [];
  let escrows: any[] = [];

  // API Routes
  // Farmer submits produce batch
  app.post('/api/produce/register', (req, res) => {
    const { farmer, cropType, quantity, location, photoUrl } = req.body;
    const batchId = `BATCH-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    const newBatch = {
      batchId,
      farmer,
      cropType,
      quantity,
      location,
      photoUrl,
      status: 'Pending', // Pending, Verified, Paid, Disputed
      createdAt: new Date().toISOString(),
      verifiedByBuyer: false,
      confirmedByExporter: false,
    };
    batches.push(newBatch);
    res.json({ success: true, batchId, batch: newBatch });
  });

  // Get full batch details
  app.get('/api/produce/:batchId', (req, res) => {
    const batch = batches.find(b => b.batchId === req.params.batchId);
    if (!batch) return res.status(404).json({ error: 'Batch not found' });
    res.json(batch);
  });

  // Get all batches
  app.get('/api/batches', (req, res) => {
    res.json(batches);
  });

  // Buyer approves quality
  app.post('/api/verify/approve', (req, res) => {
    const { batchId, buyer } = req.body;
    const batch = batches.find(b => b.batchId === batchId);
    if (!batch) return res.status(404).json({ error: 'Batch not found' });
    batch.verifiedByBuyer = true;
    batch.status = batch.confirmedByExporter ? 'Verified' : 'Pending (Buyer Approved)';
    res.json({ success: true, batch });
  });

  // Exporter confirms export
  app.post('/api/verify/confirm', (req, res) => {
    const { batchId, exporter } = req.body;
    const batch = batches.find(b => b.batchId === batchId);
    if (!batch) return res.status(404).json({ error: 'Batch not found' });
    batch.confirmedByExporter = true;
    batch.status = batch.verifiedByBuyer ? 'Verified' : 'Pending (Exporter Confirmed)';
    res.json({ success: true, batch });
  });

  // Buyer deposits payment
  app.post('/api/payment/deposit', (req, res) => {
    const { batchId, amount, buyer } = req.body;
    const batch = batches.find(b => b.batchId === batchId);
    if (!batch) return res.status(404).json({ error: 'Batch not found' });
    
    const escrow = {
      batchId,
      amount,
      buyer,
      status: 'Deposited',
      createdAt: new Date().toISOString(),
    };
    escrows.push(escrow);
    batch.status = 'Paid (Escrow)';
    res.json({ success: true, escrow });
  });

  // Get escrow balance and state for a batch
  app.get('/api/payment/:batchId', (req, res) => {
    const escrow = escrows.find(e => e.batchId === req.params.batchId);
    res.json(escrow || { status: 'None', amount: 0 });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
