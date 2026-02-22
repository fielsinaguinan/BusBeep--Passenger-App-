import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Clock, CheckCircle2, Circle, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface TimelineStep {
  id: number;
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'current' | 'pending';
}

export function TripStatusScreen() {
  const navigate = useNavigate();
  const { trackingId } = useParams();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [timelineSteps, setTimelineSteps] = useState<TimelineStep[]>([
    {
      id: 1,
      title: 'Departed Cubao Terminal',
      description: 'Bus departed on schedule',
      timestamp: '12:30 PM',
      status: 'completed'
    },
    {
      id: 2,
      title: 'In Transit via NLEX',
      description: 'Currently on North Luzon Expressway',
      timestamp: '1:45 PM',
      status: 'completed'
    },
    {
      id: 3,
      title: 'Approaching Cabanatuan',
      description: 'Expected arrival in 30 minutes',
      timestamp: '2:15 PM (Est.)',
      status: 'current'
    },
    {
      id: 4,
      title: 'Arrived at Cabanatuan Terminal',
      description: 'Final destination',
      timestamp: '2:45 PM (Est.)',
      status: 'pending'
    }
  ]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
      alert('Status updated!');
    }, 1500);
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 pt-6 pb-8 text-white">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-4 text-white/90 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="text-sm">Back to Home</span>
        </button>
        <h1 className="text-2xl font-bold mb-1">Trip & Cargo Status</h1>
        <p className="text-blue-100 text-sm">Tracking ID: {trackingId || 'TR123456'}</p>
      </div>

      {/* Route Details Card */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="p-5 bg-white shadow-xl border-0">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Route Details
          </h2>
          
          <div className="space-y-4">
            {/* Origin and Destination */}
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <div className="w-0.5 h-12 bg-gray-300"></div>
                <div className="w-3 h-3 rounded-full bg-green-600"></div>
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <p className="text-xs text-gray-500">Origin</p>
                  <p className="text-lg font-bold text-gray-800">Cubao Terminal</p>
                  <p className="text-sm text-gray-600">Quezon City, Metro Manila</p>
                </div>
                
                <div>
                  <p className="text-xs text-gray-500">Destination</p>
                  <p className="text-lg font-bold text-gray-800">Cabanatuan Terminal</p>
                  <p className="text-sm text-gray-600">Nueva Ecija</p>
                </div>
              </div>
            </div>

            {/* Scheduled Arrival Time */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Scheduled Arrival Time</p>
                  <p className="text-xl font-bold text-blue-600">2:45 PM</p>
                  <p className="text-xs text-green-600 font-medium">On time</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Status Timeline */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Status Timeline</h2>
        
        <Card className="p-6 bg-white border-0 shadow-md">
          <div className="space-y-6">
            {timelineSteps.map((step, index) => (
              <div key={step.id} className="relative flex gap-4">
                {/* Timeline Line */}
                {index < timelineSteps.length - 1 && (
                  <div className="absolute left-[15px] top-[32px] w-0.5 h-[calc(100%+8px)] bg-gray-300"></div>
                )}
                
                {/* Status Icon */}
                <div className="relative z-10">
                  {step.status === 'completed' && (
                    <div className="bg-green-500 rounded-full p-1">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                  )}
                  {step.status === 'current' && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                      <div className="relative bg-blue-600 rounded-full p-1">
                        <Circle className="h-5 w-5 text-white fill-white" />
                      </div>
                    </div>
                  )}
                  {step.status === 'pending' && (
                    <div className="bg-gray-300 rounded-full p-1">
                      <Circle className="h-5 w-5 text-gray-500" />
                    </div>
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 pb-2">
                  <div className={`${
                    step.status === 'current' 
                      ? 'bg-blue-50 border-2 border-blue-200' 
                      : step.status === 'completed'
                      ? 'bg-green-50/50'
                      : 'bg-gray-50'
                  } rounded-lg p-4 transition-colors`}>
                    <p className={`font-bold mb-1 ${
                      step.status === 'current' 
                        ? 'text-blue-900' 
                        : step.status === 'completed'
                        ? 'text-gray-900'
                        : 'text-gray-500'
                    }`}>
                      {step.title}
                    </p>
                    <p className={`text-sm mb-2 ${
                      step.status === 'pending' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {step.description}
                    </p>
                    <p className={`text-xs font-medium ${
                      step.status === 'current'
                        ? 'text-blue-600'
                        : step.status === 'completed'
                        ? 'text-green-600'
                        : 'text-gray-400'
                    }`}>
                      {step.timestamp}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Refresh Button */}
      <div className="px-6 mb-6">
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-xl font-semibold shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : 'Refresh Status'}
        </Button>
      </div>
    </>
  );
}
