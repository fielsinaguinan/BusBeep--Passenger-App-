import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, Package, CheckCircle2, Circle, Truck } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';

interface CargoStatus {
  id: number;
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'current' | 'pending';
}

export function TrackPadalaScreen() {
  const navigate = useNavigate();
  const [waybillNumber, setWaybillNumber] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  // Mock cargo status data
  const [cargoStatuses] = useState<CargoStatus[]>([
    {
      id: 1,
      title: 'Received at Terminal',
      description: 'Package received at Sabang Terminal',
      timestamp: 'Feb 19, 2026 - 10:30 AM',
      status: 'completed'
    },
    {
      id: 2,
      title: 'In Transit on PB-015',
      description: 'Package loaded on bus to Cubao',
      timestamp: 'Feb 19, 2026 - 12:45 PM',
      status: 'completed'
    },
    {
      id: 3,
      title: 'Arrived at Cubao Terminal',
      description: 'Package arrived at destination terminal',
      timestamp: 'Feb 19, 2026 - 3:20 PM',
      status: 'current'
    },
    {
      id: 4,
      title: 'Ready for Pickup',
      description: 'Package ready for recipient collection',
      timestamp: 'Pending',
      status: 'pending'
    }
  ]);

  const handleSearch = () => {
    if (!waybillNumber.trim()) {
      alert('Please enter a waybill tracking number');
      return;
    }
    setIsTracking(true);
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 pt-6 pb-8 text-white">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-4 text-white/90 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="text-sm">Back to Home</span>
        </button>
        <div className="flex items-center gap-3 mb-2">
          <Package className="h-7 w-7" />
          <h1 className="text-2xl font-bold">Track My Padala</h1>
        </div>
        <p className="text-green-100 text-sm">Track your cargo shipment</p>
      </div>

      {/* Search Section */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="p-5 bg-white shadow-xl border-0">
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            Waybill Tracking Number
          </label>
          <div className="relative mb-3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Enter waybill tracking number"
              value={waybillNumber}
              onChange={(e) => setWaybillNumber(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-12 pr-4 py-6 text-base border-2 border-gray-200 rounded-xl focus:border-green-700"
            />
          </div>
          <Button
            onClick={handleSearch}
            className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <Search className="h-5 w-5" />
            Track Cargo
          </Button>
        </Card>
      </div>

      {/* Tracking Results */}
      {isTracking && (
        <>
          {/* Cargo Info Card */}
          <div className="px-6 mb-6">
            <Card className="p-5 bg-green-50 border-2 border-green-700">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-green-700 p-2 rounded-lg">
                  <Truck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Tracking Number</p>
                  <p className="text-lg font-bold text-gray-800">{waybillNumber || 'WB-2026-001234'}</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-gray-500">From</p>
                    <p className="font-semibold text-gray-800">Sabang Terminal</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">To</p>
                    <p className="font-semibold text-gray-800">Cubao Terminal</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Status Timeline */}
          <div className="px-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Shipment Status</h2>
            
            <Card className="p-6 bg-white border-0 shadow-md">
              <div className="space-y-6">
                {cargoStatuses.map((status, index) => (
                  <div key={status.id} className="relative flex gap-4">
                    {/* Timeline Line */}
                    {index < cargoStatuses.length - 1 && (
                      <div 
                        className={`absolute left-[15px] top-[32px] w-0.5 h-[calc(100%+8px)] ${
                          status.status === 'completed' ? 'bg-green-700' : 'bg-gray-300'
                        }`}
                      ></div>
                    )}
                    
                    {/* Status Icon */}
                    <div className="relative z-10">
                      {status.status === 'completed' && (
                        <div className="bg-green-700 rounded-full p-1">
                          <CheckCircle2 className="h-5 w-5 text-white" />
                        </div>
                      )}
                      {status.status === 'current' && (
                        <div className="relative">
                          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                          <div className="relative bg-green-700 rounded-full p-1.5">
                            <div className="w-3 h-3 bg-white rounded-full"></div>
                          </div>
                        </div>
                      )}
                      {status.status === 'pending' && (
                        <div className="bg-gray-300 rounded-full p-1">
                          <Circle className="h-5 w-5 text-gray-500" />
                        </div>
                      )}
                    </div>

                    {/* Status Content */}
                    <div className="flex-1 pb-2">
                      <div className={`rounded-lg p-4 ${
                        status.status === 'current' 
                          ? 'bg-green-50 border-2 border-green-700' 
                          : status.status === 'completed'
                          ? 'bg-green-50/50 border border-green-200'
                          : 'bg-gray-50 border border-gray-200'
                      }`}>
                        <p className={`font-bold mb-1 ${
                          status.status === 'current' 
                            ? 'text-green-900' 
                            : status.status === 'completed'
                            ? 'text-gray-900'
                            : 'text-gray-500'
                        }`}>
                          {status.title}
                        </p>
                        <p className={`text-sm mb-2 ${
                          status.status === 'pending' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {status.description}
                        </p>
                        <p className={`text-xs font-medium ${
                          status.status === 'current'
                            ? 'text-green-700'
                            : status.status === 'completed'
                            ? 'text-green-600'
                            : 'text-gray-400'
                        }`}>
                          {status.timestamp}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Help Section */}
          <div className="px-6 mb-6">
            <Card className="p-4 bg-blue-50 border border-blue-200">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Need help?</span> Contact our support team if your package status hasn't updated in 24 hours.
              </p>
            </Card>
          </div>
        </>
      )}

      {/* Instructions (shown when not tracking) */}
      {!isTracking && (
        <div className="px-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">How to Track</h2>
          <Card className="p-5 bg-gray-50 border border-gray-200">
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex gap-3">
                <span className="font-bold text-green-700">1.</span>
                <span>Enter your waybill tracking number provided at the terminal</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-700">2.</span>
                <span>Click "Track Cargo" to view real-time shipment status</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-700">3.</span>
                <span>Receive updates on your package's journey and pickup status</span>
              </li>
            </ul>
          </Card>
        </div>
      )}
    </>
  );
}
