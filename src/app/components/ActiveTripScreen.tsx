import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Share2, MessageSquare, CheckCircle2, Circle, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { TerminalStopoverModal } from './TerminalStopoverModal';

interface TripMilestone {
  id: number;
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'current' | 'pending';
  isTerminal?: boolean;
  terminalName?: string;
  stopDuration?: string;
}

export function ActiveTripScreen() {
  const navigate = useNavigate();
  const [shareLink] = useState('baliwag.app/track/TR-2026-001234');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTerminal, setSelectedTerminal] = useState<{ name: string; duration: string } | null>(null);

  const [milestones] = useState<TripMilestone[]>([
    {
      id: 1,
      title: 'Departed Sabang Terminal',
      description: 'Bus PB-015 left on schedule',
      timestamp: '12:30 PM',
      status: 'completed'
    },
    {
      id: 2,
      title: 'Tarlac Terminal Stopover',
      description: 'Brief stop for passengers',
      timestamp: '1:15 PM',
      status: 'completed',
      isTerminal: true,
      terminalName: 'Tarlac Terminal',
      stopDuration: '15 minutes'
    },
    {
      id: 3,
      title: 'In Transit to Cubao',
      description: 'Currently on North Luzon Expressway',
      timestamp: '1:45 PM',
      status: 'current'
    },
    {
      id: 4,
      title: 'Approaching Cubao Terminal',
      description: 'Expected arrival in 30 minutes',
      timestamp: '2:15 PM (Est.)',
      status: 'pending'
    },
    {
      id: 5,
      title: 'Arrived at Cubao Terminal',
      description: 'Journey complete',
      timestamp: '2:45 PM (Est.)',
      status: 'pending'
    }
  ]);

  const handleShareRide = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Baliwag Transit Trip',
        text: 'Track my journey in real-time',
        url: shareLink
      }).catch(() => {
        copyToClipboard();
      });
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    const textarea = document.createElement('textarea');
    textarea.value = `https://${shareLink}`;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand('copy');
      alert('Tracking link copied to clipboard!');
    } catch (err) {
      alert(`Copy this link to share: https://${shareLink}`);
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleTerminalClick = (milestone: TripMilestone) => {
    if (milestone.isTerminal && milestone.terminalName && milestone.stopDuration) {
      setSelectedTerminal({ name: milestone.terminalName, duration: milestone.stopDuration });
      setModalOpen(true);
    }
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
        <h1 className="text-2xl font-bold mb-1">My Active Trip</h1>
        <p className="text-green-100 text-sm">Sabang Terminal → Cubao Terminal</p>
      </div>

      {/* Trip Info Card */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="p-5 bg-white shadow-xl border-0">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Bus Number</p>
              <p className="text-xl font-bold text-gray-800">PB-015</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1">Estimated Arrival</p>
              <p className="text-xl font-bold text-green-700">2:45 PM</p>
            </div>
          </div>

          {/* Share My Ride Button */}
          <Button
            onClick={handleShareRide}
            className="w-full bg-green-700 hover:bg-green-800 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2"
          >
            <Share2 className="h-5 w-5" />
            Share My Ride
          </Button>
        </Card>
      </div>

      {/* Journey Progress Timeline */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-green-700" />
          Journey Progress
        </h2>
        
        <Card className="p-6 bg-white border-0 shadow-md">
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div key={milestone.id} className="relative flex gap-4">
                {/* Timeline Line */}
                {index < milestones.length - 1 && (
                  <div 
                    className={`absolute left-[15px] top-[32px] w-0.5 h-[calc(100%+8px)] ${
                      milestone.status === 'completed' ? 'bg-green-700' : 'bg-gray-300'
                    }`}
                  ></div>
                )}
                
                {/* Status Icon */}
                <div className="relative z-10">
                  {milestone.status === 'completed' && (
                    <div className="bg-green-700 rounded-full p-1">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                  )}
                  {milestone.status === 'current' && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                      <div className="relative bg-green-700 rounded-full p-1.5">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                    </div>
                  )}
                  {milestone.status === 'pending' && (
                    <div className="bg-gray-300 rounded-full p-1">
                      <Circle className="h-5 w-5 text-gray-500" />
                    </div>
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 pb-2">
                  <button
                    onClick={() => handleTerminalClick(milestone)}
                    disabled={!milestone.isTerminal}
                    className={`w-full rounded-lg p-4 text-left transition-all ${
                      milestone.isTerminal ? 'hover:shadow-md cursor-pointer' : 'cursor-default'
                    } ${
                      milestone.status === 'current' 
                        ? 'bg-green-50 border-2 border-green-700' 
                        : milestone.status === 'completed'
                        ? 'bg-green-50/50 border border-green-200'
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <p className={`font-bold mb-1 ${
                      milestone.status === 'current' 
                        ? 'text-green-900' 
                        : milestone.status === 'completed'
                        ? 'text-gray-900'
                        : 'text-gray-500'
                    }`}>
                      {milestone.title}
                    </p>
                    <p className={`text-sm mb-2 ${
                      milestone.status === 'pending' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {milestone.description}
                    </p>
                    <p className={`text-xs font-medium ${
                      milestone.status === 'current'
                        ? 'text-green-700'
                        : milestone.status === 'completed'
                        ? 'text-green-600'
                        : 'text-gray-400'
                    }`}>
                      {milestone.timestamp}
                    </p>
                    {milestone.isTerminal && milestone.status === 'completed' && (
                      <p className="text-xs text-green-700 mt-2 font-semibold">
                        Tap to view amenities →
                      </p>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Report Ride Comfort - Floating Button */}
      <div className="px-6 mb-6">
        <Button
          onClick={() => navigate('/comfort-report')}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-6 rounded-xl font-semibold text-lg shadow-lg flex items-center justify-center gap-2"
        >
          <MessageSquare className="h-5 w-5" />
          Report Ride Comfort
        </Button>
        <p className="text-center text-xs text-gray-500 mt-2">
          Only available during active trips
        </p>
      </div>

      {/* Terminal Stopover Modal */}
      {selectedTerminal && (
        <TerminalStopoverModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          terminalName={selectedTerminal.name}
          stopDuration={selectedTerminal.duration}
        />
      )}
    </>
  );
}
