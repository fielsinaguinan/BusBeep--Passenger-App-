import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Calculator, Info, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const terminals = [
  { value: 'sabang', label: 'Sabang Terminal' },
  { value: 'cubao', label: 'Cubao Terminal' },
  { value: 'pasay', label: 'Pasay Terminal' },
  { value: 'cabanatuan', label: 'Cabanatuan Terminal' },
  { value: 'baguio', label: 'Baguio Terminal' },
  { value: 'dagupan', label: 'Dagupan Terminal' },
];

const passengerTypes = [
  { value: 'regular', label: 'Regular', discount: 0 },
  { value: 'discounted', label: 'Discounted (Student/Senior/PWD - 20%)', discount: 0.20 },
];

const fareRates: { [key: string]: number } = {
  'sabang-cubao': 120,
  'sabang-pasay': 150,
  'sabang-cabanatuan': 200,
  'sabang-baguio': 380,
  'sabang-dagupan': 320,
  'cubao-pasay': 50,
  'cubao-cabanatuan': 180,
  'cubao-baguio': 450,
  'cubao-dagupan': 350,
  'pasay-cabanatuan': 200,
  'pasay-baguio': 480,
  'pasay-dagupan': 380,
  'cabanatuan-baguio': 250,
  'cabanatuan-dagupan': 150,
  'dagupan-baguio': 180,
};

interface RecentSearch {
  origin: string;
  destination: string;
  fare: number;
  passengerType: string;
}

export function FareCalculatorScreen() {
  const navigate = useNavigate();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [passengerType, setPassengerType] = useState('regular');
  const [calculatedFare, setCalculatedFare] = useState<number | null>(null);

  // Mock recent searches
  const [recentSearches] = useState<RecentSearch[]>([
    { origin: 'Sabang Terminal', destination: 'Cubao Terminal', fare: 120, passengerType: 'Regular' },
    { origin: 'Cubao Terminal', destination: 'Baguio Terminal', fare: 360, passengerType: 'Discounted' },
    { origin: 'Pasay Terminal', destination: 'Cabanatuan Terminal', fare: 200, passengerType: 'Regular' },
  ]);

  const calculateFare = () => {
    if (!origin || !destination) {
      alert('Please select both origin and destination');
      return;
    }
    
    if (origin === destination) {
      alert('Origin and destination cannot be the same');
      return;
    }

    // Generate route key (always alphabetically sorted)
    const route = [origin, destination].sort().join('-');
    
    const baseFare = fareRates[route] || 100;
    const selectedType = passengerTypes.find(t => t.value === passengerType);
    const discount = selectedType?.discount || 0;
    const finalFare = baseFare * (1 - discount);
    
    setCalculatedFare(finalFare);
  };

  const loadRecentSearch = (search: RecentSearch) => {
    const originValue = terminals.find(t => t.label === search.origin)?.value || '';
    const destinationValue = terminals.find(t => t.label === search.destination)?.value || '';
    const typeValue = search.passengerType === 'Regular' ? 'regular' : 'discounted';
    
    setOrigin(originValue);
    setDestination(destinationValue);
    setPassengerType(typeValue);
    setCalculatedFare(search.fare);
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
          <Calculator className="h-7 w-7" />
          <h1 className="text-2xl font-bold">Fare Calculator</h1>
        </div>
        <p className="text-green-100 text-sm">Estimate your trip cost</p>
      </div>

      {/* Main Card */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="p-6 bg-white shadow-xl border-0">
          
          {/* Origin Terminal */}
          <div className="mb-5">
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">
              Origin
            </Label>
            <Select value={origin} onValueChange={setOrigin}>
              <SelectTrigger className="w-full h-14 text-base border-2 border-gray-200 rounded-xl focus:border-green-700">
                <SelectValue placeholder="Select origin terminal" />
              </SelectTrigger>
              <SelectContent>
                {terminals.map((terminal) => (
                  <SelectItem key={terminal.value} value={terminal.value}>
                    {terminal.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Destination Terminal */}
          <div className="mb-5">
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">
              Destination
            </Label>
            <Select value={destination} onValueChange={setDestination}>
              <SelectTrigger className="w-full h-14 text-base border-2 border-gray-200 rounded-xl focus:border-green-700">
                <SelectValue placeholder="Select destination terminal" />
              </SelectTrigger>
              <SelectContent>
                {terminals.map((terminal) => (
                  <SelectItem key={terminal.value} value={terminal.value}>
                    {terminal.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Passenger Type */}
          <div className="mb-6">
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">
              Passenger Type
            </Label>
            <Select value={passengerType} onValueChange={setPassengerType}>
              <SelectTrigger className="w-full h-14 text-base border-2 border-gray-200 rounded-xl focus:border-green-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {passengerTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Calculate Button */}
          <Button
            onClick={calculateFare}
            disabled={!origin || !destination}
            className="w-full bg-green-700 hover:bg-green-800 text-white py-6 rounded-xl font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Calculate Fare
          </Button>
        </Card>
      </div>

      {/* Result Section */}
      {calculatedFare !== null && (
        <div className="px-6 mb-6">
          <Card className="p-6 bg-green-50 border-2 border-green-700 shadow-md">
            <p className="text-sm text-gray-600 mb-2 text-center">Total Fare</p>
            <p className="text-5xl font-bold text-green-800 text-center mb-4">
              ₱{calculatedFare.toFixed(2)}
            </p>
            
            <div className="bg-white rounded-lg p-4 flex gap-3">
              <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <span className="font-semibold">Rates subject to LTFRB guidelines.</span> This is an estimated fare and may vary based on current regulations.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Recent Searches */}
      <div className="px-6 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-800">Recent Searches</h2>
        </div>
        <div className="space-y-3">
          {recentSearches.map((search, index) => (
            <button
              key={index}
              onClick={() => loadRecentSearch(search)}
              className="w-full bg-white border-2 border-gray-200 hover:border-green-700 rounded-xl p-4 transition-all text-left active:scale-98"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-gray-800 text-sm">
                  {search.origin} → {search.destination}
                </p>
                <p className="font-bold text-green-700">₱{search.fare.toFixed(2)}</p>
              </div>
              <p className="text-xs text-gray-500">{search.passengerType}</p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
