import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, Moon, Volume2, Phone, ChevronDown, ChevronUp, LogOut, HelpCircle, Package } from 'lucide-react';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Button } from './ui/button';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

interface Terminal {
  id: number;
  name: string;
  phone: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: 'How to avail 20% Discount?',
    answer: 'Present a valid ID (Student ID, PWD ID, or Senior Citizen ID) at the ticket counter before purchasing your ticket. The 20% discount will be automatically applied as per LTFRB regulations.'
  },
  {
    id: 2,
    question: 'Prohibited Cargo Items',
    answer: 'Prohibited items include: flammable materials, explosives, weapons, illegal drugs, perishable food without proper packaging, live animals (except small pets in carriers), and items exceeding weight limits.'
  },
  {
    id: 3,
    question: 'Baggage Allowance Limits',
    answer: 'Each passenger is allowed 2 pieces of hand-carried luggage (max 7kg each) and 2 checked baggage (max 20kg each). Excess baggage will be charged ₱50 per kg. Musical instruments and sports equipment require prior arrangement.'
  }
];

const terminals: Terminal[] = [
  { id: 1, name: 'Cubao Terminal', phone: '(02) 8912-3456' },
  { id: 2, name: 'Grace Park Terminal', phone: '(02) 8734-5678' },
  { id: 3, name: 'Sabang Headquarters', phone: '(045) 456-7890' }
];

export function ProfileScreen() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [accessibility, setAccessibility] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [expandedBaggage, setExpandedBaggage] = useState(false);

  const toggleFAQ = (id: number) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleAccessibilityToggle = () => {
    setAccessibility(!accessibility);
    if (!accessibility) {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance('Accessibility voice updates enabled');
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const handleLogout = () => {
    const confirmLogout = confirm('Are you sure you want to log out?');
    if (confirmLogout) {
      navigate('/login');
    }
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 pt-6 pb-8 text-white">
        <h1 className="text-2xl font-bold mb-1">My Account</h1>
        <p className="text-green-100 text-sm">Profile and preferences</p>
      </div>

      {/* Profile Card */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="p-5 bg-white shadow-xl border-0">
          <div className="flex items-center gap-4">
            {/* User Avatar */}
            <div className="bg-green-100 rounded-full p-4">
              <User className="h-10 w-10 text-green-700" />
            </div>
            
            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-1">Juan Dela Cruz</h2>
              <p className="text-sm text-gray-600">09XX-XXX-XXXX</p>
            </div>
            
            {/* Edit Button */}
            <button className="text-green-700 hover:text-green-800 text-sm font-semibold">
              Edit
            </button>
          </div>
        </Card>
      </div>

      {/* App Settings Section */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">App Settings</h2>
        
        <Card className="p-5 bg-white border-0 shadow-md">
          <div className="space-y-4">
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-gray-800 p-2 rounded-lg">
                  <Moon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <Label htmlFor="dark-mode" className="text-sm font-semibold text-gray-800 cursor-pointer">
                    Dark Mode
                  </Label>
                  <p className="text-xs text-gray-500">Night traveler mode</p>
                </div>
              </div>
              <Switch
                id="dark-mode"
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>

            {/* Accessibility Toggle */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Volume2 className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <Label htmlFor="accessibility" className="text-sm font-semibold text-gray-800 cursor-pointer">
                    Accessibility (Voice Updates)
                  </Label>
                  <p className="text-xs text-gray-500">Audio announcements</p>
                </div>
              </div>
              <Switch
                id="accessibility"
                checked={accessibility}
                onCheckedChange={handleAccessibilityToggle}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Help & Support Section */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Help & Support</h2>
        
        {/* FAQs Accordion */}
        <div className="mb-3">
          <Card className="overflow-hidden border-0 shadow-md">
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === null ? 1 : null)}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <HelpCircle className="h-5 w-5 text-blue-600" />
                </div>
                <span className="font-semibold text-gray-800 text-sm">
                  FAQs
                </span>
              </div>
              {expandedFAQ !== null ? (
                <ChevronUp className="h-5 w-5 text-green-700 flex-shrink-0" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
              )}
            </button>
            
            {expandedFAQ !== null && (
              <div className="px-5 pb-4 pt-0 space-y-3">
                {faqs.map((faq) => (
                  <div key={faq.id}>
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">
                          {faq.question}
                        </span>
                        {expandedFAQ === faq.id ? (
                          <ChevronUp className="h-4 w-4 text-green-700 flex-shrink-0 ml-2" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0 ml-2" />
                        )}
                      </div>
                    </button>
                    {expandedFAQ === faq.id && (
                      <div className="mt-2 bg-green-50 rounded-lg p-3 border-l-4 border-green-700">
                        <p className="text-xs text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Baggage Guidelines Accordion */}
        <div className="mb-3">
          <Card className="overflow-hidden border-0 shadow-md">
            <button
              onClick={() => setExpandedBaggage(!expandedBaggage)}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Package className="h-5 w-5 text-purple-600" />
                </div>
                <span className="font-semibold text-gray-800 text-sm">
                  Baggage Guidelines
                </span>
              </div>
              {expandedBaggage ? (
                <ChevronUp className="h-5 w-5 text-green-700 flex-shrink-0" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
              )}
            </button>
            
            {expandedBaggage && (
              <div className="px-5 pb-4 pt-0">
                <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-600">
                  <h4 className="font-semibold text-sm text-gray-800 mb-2">Allowed Baggage</h4>
                  <ul className="text-xs text-gray-700 space-y-1 mb-3">
                    <li>• Hand-carried: 2 pieces (max 7kg each)</li>
                    <li>• Checked baggage: 2 pieces (max 20kg each)</li>
                    <li>• Excess: ₱50 per kg</li>
                  </ul>
                  <h4 className="font-semibold text-sm text-gray-800 mb-2">Prohibited Items</h4>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    Flammable materials, explosives, weapons, illegal drugs, perishable food without proper packaging.
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Terminal Hotlines */}
        <div className="space-y-3">
          {terminals.map((terminal) => (
            <Card
              key={terminal.id}
              className="border-0 shadow-md hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => handleCall(terminal.phone)}
                className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Phone className="h-5 w-5 text-green-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">
                      {terminal.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {terminal.phone}
                    </p>
                  </div>
                </div>
                <div className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors">
                  Call
                </div>
              </button>
            </Card>
          ))}
        </div>
      </div>

      {/* Log Out Button */}
      <div className="px-6 mb-8">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full border-2 border-red-600 text-red-600 hover:bg-red-50 py-6 rounded-xl font-semibold text-lg flex items-center justify-center gap-2"
        >
          <LogOut className="h-5 w-5" />
          Log Out
        </Button>
      </div>
    </>
  );
}
