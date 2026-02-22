import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Calculator, Package, Bus, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import btiLogo from './assets/logo.png';

const newsItems = [
  {
    id: 1,
    title: 'New Route: Manila to Baguio Express',
    description: 'Now with daily trips starting February 25, 2026',
    date: 'Feb 20, 2026'
  },
  {
    id: 2,
    title: 'PWD Discount Now Available',
    description: '20% discount for PWD cardholders with valid ID',
    date: 'Feb 18, 2026'
  },
  {
    id: 3,
    title: 'Terminal Renovation Complete',
    description: 'Cubao Terminal now features improved facilities',
    date: 'Feb 15, 2026'
  }
];

export function HomeScreen() {
  const navigate = useNavigate();
  const [currentNews, setCurrentNews] = useState(0);

  const nextNews = () => {
    setCurrentNews((prev) => (prev + 1) % newsItems.length);
  };

  const prevNews = () => {
    setCurrentNews((prev) => (prev - 1 + newsItems.length) % newsItems.length);
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-white-700 to-green-600 px-6 pt-6 pb-8 text-white">
        {/* Replace the h1 with the img tag */}
        <img 
          src={btiLogo} 
          alt="Baliwag Transit Inc. Logo" 
          className="h-32 w-auto object-contain mb-1" 
        />
      </div>

      {/* Company News & Announcements Carousel */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="bg-white shadow-xl border-0 overflow-hidden">
          <div className="bg-green-700 px-4 py-2">
            <h2 className="text-white font-semibold text-sm">Company News & Announcements</h2>
          </div>
          <div className="p-5 relative">
            <div className="mb-3">
              <h3 className="font-bold text-gray-800 mb-1">{newsItems[currentNews].title}</h3>
              <p className="text-sm text-gray-600 mb-2">{newsItems[currentNews].description}</p>
              <p className="text-xs text-gray-400">{newsItems[currentNews].date}</p>
            </div>
            
            {/* Carousel Controls */}
            <div className="flex items-center justify-between">
              <button
                onClick={prevNews}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Previous news"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              
              <div className="flex gap-1.5">
                {newsItems.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentNews(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentNews ? 'w-6 bg-green-700' : 'w-2 bg-gray-300'
                    }`}
                    aria-label={`Go to news ${index + 1}`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextNews}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Next news"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Access Buttons */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Access</h2>
        <div className="grid grid-cols-3 gap-3">
          {/* Fare Calculator */}
          <button
            onClick={() => navigate('/fare-calculator')}
            className="bg-white border-2 border-green-700 p-4 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95 flex flex-col items-center justify-center gap-2"
          >
            <div className="bg-green-700 p-3 rounded-xl">
              <Calculator className="h-6 w-6 text-white" />
            </div>
            <p className="font-semibold text-xs text-gray-800 text-center leading-tight">
              Fare<br />Calculator
            </p>
          </button>

          {/* Track Padala */}
          <button
            onClick={() => navigate('/track-padala')}
            className="bg-white border-2 border-green-700 p-4 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95 flex flex-col items-center justify-center gap-2"
          >
            <div className="bg-green-700 p-3 rounded-xl">
              <Package className="h-6 w-6 text-white" />
            </div>
            <p className="font-semibold text-xs text-gray-800 text-center leading-tight">
              Track<br />Padala
            </p>
          </button>

          {/* My Active Trip */}
          <button
            onClick={() => navigate('/active-trip')}
            className="bg-white border-2 border-green-700 p-4 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95 flex flex-col items-center justify-center gap-2"
          >
            <div className="bg-green-700 p-3 rounded-xl">
              <Bus className="h-6 w-6 text-white" />
            </div>
            <p className="font-semibold text-xs text-gray-800 text-center leading-tight">
              My Active<br />Trip
            </p>
          </button>
        </div>
      </div>

      {/* Information Card */}
      <div className="px-6 mb-6">
        <Card className="p-5 bg-green-50 border-2 border-green-200">
          <h3 className="font-bold text-green-900 mb-2 text-sm">Need Help?</h3>
          <p className="text-sm text-green-800 mb-3">
            Check our FAQs and terminal hotlines in the Profile section for assistance with bookings and cargo tracking.
          </p>
          <Button
            onClick={() => navigate('/profile')}
            className="w-full bg-green-700 hover:bg-green-800 text-white rounded-lg"
          >
            Go to Help & Support
          </Button>
        </Card>
      </div>
    </>
  );
}