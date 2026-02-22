import { useState } from 'react';
import { Phone, ChevronDown, ChevronUp, Moon, Volume2 } from 'lucide-react';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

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

export function SupportScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [accessibility, setAccessibility] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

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

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 pt-6 pb-8 text-white">
        <h1 className="text-2xl font-bold mb-1">Support & Settings</h1>
        <p className="text-green-100 text-sm">Help and preferences</p>
      </div>

      {/* Preferences Card */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="p-5 bg-white shadow-xl border-0">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Preferences</h2>
          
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

      {/* FAQs Section */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
        
        <div className="space-y-3">
          {faqs.map((faq) => (
            <Card key={faq.id} className="overflow-hidden border-0 shadow-md">
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-800 text-sm pr-4">
                  {faq.question}
                </span>
                {expandedFAQ === faq.id ? (
                  <ChevronUp className="h-5 w-5 text-green-700 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {expandedFAQ === faq.id && (
                <div className="px-5 pb-4 pt-0">
                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-700">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Terminal Hotlines Section */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Terminal Hotlines</h2>
        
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

      {/* Info Card */}
      <div className="px-6 mb-6">
        <Card className="p-4 bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-900 leading-relaxed">
            <span className="font-semibold">Need more help?</span> Our customer service team is available 24/7 to assist you with bookings, cargo inquiries, and travel information.
          </p>
        </Card>
      </div>
    </>
  );
}
