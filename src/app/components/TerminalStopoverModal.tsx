import { X, Store, Utensils, WashingMachine, Armchair } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface TerminalStopoverModalProps {
  isOpen: boolean;
  onClose: () => void;
  terminalName: string;
  stopDuration: string;
}

interface Amenity {
  icon: React.ReactNode;
  label: string;
}

const amenities: Amenity[] = [
  { icon: <WashingMachine className="h-6 w-6" />, label: 'Restrooms' },
  { icon: <Utensils className="h-6 w-6" />, label: 'Food Stalls' },
  { icon: <Store className="h-6 w-6" />, label: 'Convenience Store' },
  { icon: <Armchair className="h-6 w-6" />, label: 'Waiting Area' },
];

export function TerminalStopoverModal({ isOpen, onClose, terminalName, stopDuration }: TerminalStopoverModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 animate-in fade-in duration-200">
      <div className="w-full max-w-[400px] bg-white rounded-t-3xl shadow-2xl animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 py-5 rounded-t-3xl text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-6 text-white/90 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <h2 className="text-xl font-bold mb-1">{terminalName} Stopover</h2>
          <p className="text-green-100 text-sm">Estimated stop: {stopDuration}</p>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Available Amenities</h3>
          
          {/* Amenities Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {amenities.map((amenity, index) => (
              <Card key={index} className="p-4 border-2 border-gray-200 hover:border-green-700 transition-colors">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="bg-green-100 p-3 rounded-xl text-green-700">
                    {amenity.icon}
                  </div>
                  <p className="text-sm font-semibold text-gray-800">{amenity.label}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Info Card */}
          <Card className="p-4 bg-green-50 border border-green-200 mb-6">
            <p className="text-xs text-green-900 leading-relaxed">
              <span className="font-semibold">Quick Stop:</span> Please stay within the terminal area. 
              The bus will depart after {stopDuration}.
            </p>
          </Card>

          {/* Close Button */}
          <Button
            onClick={onClose}
            className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl font-semibold"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
