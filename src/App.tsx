import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  User, 
  QrCode, 
  Wallet, 
  CheckCircle2, 
  AlertCircle, 
  Truck, 
  Plus,
  Search,
  ArrowRight,
  LogOut,
  MapPin,
  Package,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { apiService, Batch } from './services/api_service';
import { cn } from './lib/utils';

// --- Components ---

const StatusBadge = ({ status }: { status: string }) => {
  const getColors = () => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'verified': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'paid (escrow)': return 'bg-green-100 text-green-700 border-green-200';
      case 'disputed': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <span className={cn("px-2 py-1 rounded-full text-xs font-medium border", getColors())}>
      {status}
    </span>
  );
};

// --- Screens ---

const LoginScreen = ({ onLogin }: { onLogin: (role: string, address: string) => void }) => {
  const [address, setAddress] = useState('0x71C765...d897');
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-emerald-50">
      <div className="w-full max-w-md p-8 bg-white rounded-3xl shadow-xl border border-emerald-100">
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-emerald-600 rounded-2xl shadow-lg">
          <Package className="text-white w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-center text-emerald-900 mb-2">AgriChain</h1>
        <p className="text-center text-emerald-600 mb-8">Blockchain Supply Chain Platform</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-emerald-700 mb-1">Wallet Address</label>
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              placeholder="0x..."
            />
          </div>
          
          <div className="grid grid-cols-1 gap-3 pt-4">
            <button 
              onClick={() => onLogin('Farmer', address)}
              className="flex items-center justify-between w-full px-6 py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-md"
            >
              <span>Login as Farmer</span>
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => onLogin('Buyer', address)}
              className="flex items-center justify-between w-full px-6 py-4 bg-white text-emerald-700 border-2 border-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
            >
              <span>Login as Buyer</span>
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => onLogin('Exporter', address)}
              className="flex items-center justify-between w-full px-6 py-4 bg-white text-emerald-700 border-2 border-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
            >
              <span>Login as Exporter</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        <p className="mt-8 text-xs text-center text-emerald-400">
          Securely connecting Zambian farmers to global markets.
        </p>
      </div>
    </div>
  );
};

const FarmerDashboard = ({ address }: { address: string }) => {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    cropType: '',
    quantity: '',
    location: 'Lusaka, Zambia',
  });

  useEffect(() => {
    loadBatches();
  }, [address]);

  const loadBatches = async () => {
    const data = await apiService.getAllBatches();
    setBatches(data.filter((b: Batch) => b.farmer === address));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiService.registerProduce({
      ...formData,
      farmer: address,
      quantity: Number(formData.quantity),
      photoUrl: 'https://picsum.photos/seed/maize/400/300'
    });
    setShowForm(false);
    loadBatches();
  };

  return (
    <div className="p-6 pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-emerald-900">Farmer Dashboard</h2>
          <p className="text-emerald-600 text-sm truncate w-48">{address}</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="p-3 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-700 transition-all active:scale-95"
        >
          <Plus size={24} />
        </button>
      </header>

      <div className="space-y-4">
        <h3 className="font-semibold text-emerald-800 flex items-center gap-2">
          <History size={18} />
          Your Recent Batches
        </h3>
        
        {batches.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-dashed border-emerald-200 text-center">
            <Package className="mx-auto text-emerald-200 mb-2" size={48} />
            <p className="text-emerald-400">No batches registered yet.</p>
          </div>
        ) : (
          batches.map((batch) => (
            <motion.div 
              key={batch.batchId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-100 flex items-center gap-4"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-xl flex items-center justify-center overflow-hidden">
                <img src={batch.photoUrl} alt={batch.cropType} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-emerald-900">{batch.cropType}</h4>
                  <StatusBadge status={batch.status} />
                </div>
                <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                  <MapPin size={12} /> {batch.location}
                </p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm font-medium text-emerald-700">{batch.quantity} KG</span>
                  <span className="text-[10px] text-emerald-300 font-mono">{batch.batchId}</span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
          >
            <motion.div 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-emerald-900">Register New Batch</h3>
                <button onClick={() => setShowForm(false)} className="text-emerald-400 hover:text-emerald-600">
                  <AlertCircle size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-emerald-700 mb-1">Crop Type</label>
                  <select 
                    required
                    value={formData.cropType}
                    onChange={(e) => setFormData({...formData, cropType: e.target.value})}
                    className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Select Crop</option>
                    <option value="Maize">Maize</option>
                    <option value="Soybeans">Soybeans</option>
                    <option value="Wheat">Wheat</option>
                    <option value="Tobacco">Tobacco</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-emerald-700 mb-1">Quantity (KG)</label>
                  <input 
                    type="number" 
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="e.g. 500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-emerald-700 mb-1">Location</label>
                  <input 
                    type="text" 
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold shadow-lg hover:bg-emerald-700 transition-all mt-4"
                >
                  Submit to Blockchain
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BuyerDashboard = ({ address }: { address: string }) => {
  const [batches, setBatches] = useState<Batch[]>([]);

  useEffect(() => {
    loadBatches();
  }, []);

  const loadBatches = async () => {
    const data = await apiService.getAllBatches();
    setBatches(data);
  };

  const handleApprove = async (batchId: string) => {
    await apiService.approveQuality(batchId, address);
    loadBatches();
  };

  const handleDeposit = async (batchId: string) => {
    await apiService.depositPayment(batchId, 1500, address);
    loadBatches();
  };

  return (
    <div className="p-6 pb-24">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-emerald-900">Buyer Dashboard</h2>
        <p className="text-emerald-600 text-sm">Quality Inspection & Escrow</p>
      </header>

      <div className="space-y-4">
        {batches.map((batch) => (
          <motion.div 
            key={batch.batchId}
            className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100"
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-bold text-emerald-900">{batch.cropType}</h4>
              <StatusBadge status={batch.status} />
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div className="text-emerald-500">
                <p className="text-xs text-emerald-400">Farmer</p>
                <p className="truncate">{batch.farmer}</p>
              </div>
              <div className="text-emerald-500 text-right">
                <p className="text-xs text-emerald-400">Quantity</p>
                <p className="font-semibold">{batch.quantity} KG</p>
              </div>
            </div>

            <div className="flex gap-2">
              {!batch.verifiedByBuyer && (
                <button 
                  onClick={() => handleApprove(batch.batchId)}
                  className="flex-1 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={16} /> Approve Quality
                </button>
              )}
              {batch.status !== 'Paid (Escrow)' && (
                <button 
                  onClick={() => handleDeposit(batch.batchId)}
                  className="flex-1 py-2 bg-white text-emerald-600 border border-emerald-600 rounded-lg text-sm font-semibold hover:bg-emerald-50 transition-all flex items-center justify-center gap-2"
                >
                  <Wallet size={16} /> Deposit Escrow
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ExporterDashboard = ({ address }: { address: string }) => {
  const [batches, setBatches] = useState<Batch[]>([]);

  useEffect(() => {
    loadBatches();
  }, []);

  const loadBatches = async () => {
    const data = await apiService.getAllBatches();
    setBatches(data.filter((b: Batch) => b.verifiedByBuyer));
  };

  const handleConfirm = async (batchId: string) => {
    await apiService.confirmExport(batchId, address);
    loadBatches();
  };

  return (
    <div className="p-6 pb-24">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-emerald-900">Exporter Dashboard</h2>
        <p className="text-emerald-600 text-sm">Logistics & Export Confirmation</p>
      </header>

      <div className="space-y-4">
        {batches.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-dashed border-emerald-200 text-center">
            <Truck className="mx-auto text-emerald-200 mb-2" size={48} />
            <p className="text-emerald-400">No verified batches ready for export.</p>
          </div>
        ) : (
          batches.map((batch) => (
            <motion.div 
              key={batch.batchId}
              className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100"
            >
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-bold text-emerald-900">{batch.cropType}</h4>
                <StatusBadge status={batch.status} />
              </div>
              
              <div className="mb-4">
                <p className="text-xs text-emerald-400">Batch ID</p>
                <p className="text-sm font-mono text-emerald-700">{batch.batchId}</p>
              </div>

              {!batch.confirmedByExporter && (
                <button 
                  onClick={() => handleConfirm(batch.batchId)}
                  className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  <Truck size={20} /> Confirm Export
                </button>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const TrackingScreen = () => {
  const [batchId, setBatchId] = useState('');
  const [batch, setBatch] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!batchId) return;
    setLoading(true);
    const data = await apiService.getBatch(batchId);
    setBatch(data.error ? null : data);
    setLoading(false);
  };

  return (
    <div className="p-6 pb-24">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-emerald-900">Track Produce</h2>
        <p className="text-emerald-600 text-sm">Scan QR or enter Batch ID</p>
      </header>

      <div className="flex gap-2 mb-8">
        <div className="flex-1 relative">
          <input 
            type="text" 
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            placeholder="Enter Batch ID..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-emerald-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <Search className="absolute left-3 top-3.5 text-emerald-400" size={18} />
        </div>
        <button 
          onClick={handleSearch}
          className="px-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all"
        >
          Track
        </button>
      </div>

      {batch ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 rounded-3xl shadow-lg border border-emerald-100"
        >
          <div className="flex justify-center mb-6 p-4 bg-emerald-50 rounded-2xl">
            <QRCodeSVG value={batch.batchId} size={160} />
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-emerald-900">{batch.cropType}</h3>
              <StatusBadge status={batch.status} />
            </div>
            
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div>
                <p className="text-emerald-400 text-xs uppercase tracking-wider">Farmer</p>
                <p className="text-emerald-800 font-medium truncate">{batch.farmer}</p>
              </div>
              <div className="text-right">
                <p className="text-emerald-400 text-xs uppercase tracking-wider">Quantity</p>
                <p className="text-emerald-800 font-medium">{batch.quantity} KG</p>
              </div>
              <div>
                <p className="text-emerald-400 text-xs uppercase tracking-wider">Origin</p>
                <p className="text-emerald-800 font-medium">{batch.location}</p>
              </div>
              <div className="text-right">
                <p className="text-emerald-400 text-xs uppercase tracking-wider">Registered</p>
                <p className="text-emerald-800 font-medium">{new Date(batch.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-emerald-50 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className={batch.verifiedByBuyer ? "text-emerald-600" : "text-gray-300"} />
                <span className={batch.verifiedByBuyer ? "text-emerald-900" : "text-gray-400"}>Buyer Quality Approval</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className={batch.confirmedByExporter ? "text-emerald-600" : "text-gray-300"} />
                <span className={batch.confirmedByExporter ? "text-emerald-900" : "text-gray-400"}>Exporter Confirmation</span>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-emerald-300">
          <QrCode size={80} strokeWidth={1} />
          <p className="mt-4 text-emerald-400">Search for a batch to view its blockchain history</p>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<{ role: string; address: string } | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (role: string, address: string) => {
    setUser({ role, address });
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (activeTab === 'tracking') return <TrackingScreen />;
    
    switch (user.role) {
      case 'Farmer': return <FarmerDashboard address={user.address} />;
      case 'Buyer': return <BuyerDashboard address={user.address} />;
      case 'Exporter': return <ExporterDashboard address={user.address} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50 font-sans text-emerald-900">
      <div className="max-w-md mx-auto bg-emerald-50 min-h-screen relative">
        {/* Top Bar */}
        <div className="bg-white px-6 py-4 flex justify-between items-center border-b border-emerald-100 sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Package size={18} className="text-white" />
            </div>
            <span className="font-bold text-emerald-900">AgriChain</span>
          </div>
          <button onClick={handleLogout} className="text-emerald-400 hover:text-red-500 transition-colors">
            <LogOut size={20} />
          </button>
        </div>

        {/* Content */}
        <main>
          {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-100 px-6 py-3 flex justify-around items-center z-40 max-w-md mx-auto">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              "flex flex-col items-center gap-1 transition-all",
              activeTab === 'dashboard' ? "text-emerald-600" : "text-emerald-300"
            )}
          >
            <LayoutDashboard size={24} />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button 
            onClick={() => setActiveTab('tracking')}
            className={cn(
              "flex flex-col items-center gap-1 transition-all",
              activeTab === 'tracking' ? "text-emerald-600" : "text-emerald-300"
            )}
          >
            <QrCode size={24} />
            <span className="text-[10px] font-medium">Track</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-emerald-300"
          >
            <Wallet size={24} />
            <span className="text-[10px] font-medium">Wallet</span>
          </button>
          <button 
            className="flex flex-col items-center gap-1 text-emerald-300"
          >
            <User size={24} />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
