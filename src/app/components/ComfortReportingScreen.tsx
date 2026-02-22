import { useState } from 'react';
import { useNavigate } from 'react-router';
import { X, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface ReportOption {
  id: string;
  label: string;
  icon: string;
  category: 'comfort' | 'safety';
}

const reportOptions: ReportOption[] = [
  { id: 'ac-cold', label: 'AC Too Cold', icon: '❄️', category: 'comfort' },
  { id: 'ac-hot', label: 'AC Too Hot', icon: '🔥', category: 'comfort' },
  { id: 'bumpy', label: 'Bumpy Ride', icon: '🚌', category: 'comfort' },
  { id: 'overspeeding', label: 'Overspeeding', icon: '⚡', category: 'safety' },
  { id: 'reckless', label: 'Reckless Driving', icon: '⚠️', category: 'safety' },
];

export function ComfortReportingScreen() {
  const navigate = useNavigate();
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleReport = (reportId: string) => {
    setSelectedReports(prev => 
      prev.includes(reportId)
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const handleSubmit = () => {
    if (selectedReports.length === 0) {
      alert('Please select at least one report option');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset after showing success message
      setTimeout(() => {
        setSelectedReports([]);
        setIsSubmitted(false);
      }, 2000);
    }, 1000);
  };

  const comfortOptions = reportOptions.filter(opt => opt.category === 'comfort');
  const safetyOptions = reportOptions.filter(opt => opt.category === 'safety');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-[400px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {!isSubmitted ? (
          <>
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-6 text-white relative">
              <button
                onClick={() => navigate('/')}
                className="absolute top-6 right-6 text-white/90 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              <h1 className="text-2xl font-bold mb-2">How is your ride?</h1>
              <p className="text-orange-100 text-sm">Help us improve your experience</p>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[600px] overflow-y-auto">
              
              {/* Ride Comfort Section */}
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  🌡️ Ride Comfort
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {comfortOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => toggleReport(option.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                        selectedReports.includes(option.id)
                          ? 'bg-orange-50 border-orange-500 shadow-md'
                          : 'bg-white border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <span className="text-4xl mb-2">{option.icon}</span>
                      <span className={`text-xs font-semibold text-center leading-tight ${
                        selectedReports.includes(option.id) ? 'text-orange-700' : 'text-gray-700'
                      }`}>
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Safety Section */}
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Safety Concerns
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {safetyOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => toggleReport(option.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                        selectedReports.includes(option.id)
                          ? 'bg-red-50 border-red-500 shadow-md'
                          : 'bg-white border-gray-200 hover:border-red-300'
                      }`}
                    >
                      <span className="text-4xl mb-2">{option.icon}</span>
                      <span className={`text-xs font-semibold text-center leading-tight ${
                        selectedReports.includes(option.id) ? 'text-red-700' : 'text-gray-700'
                      }`}>
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Privacy Notice */}
              <Card className="p-4 bg-blue-50 border-blue-200 mb-6">
                <p className="text-xs text-blue-900 leading-relaxed">
                  🔒 <span className="font-semibold">Anonymous Report:</span> Your feedback will be 
                  sent anonymously to help improve service quality. No personal information is collected.
                </p>
              </Card>

              {/* Submit Button */}
              <Button
                onClick={handleSubmit}
                disabled={selectedReports.length === 0 || isSubmitting}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-6 rounded-xl font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </span>
                ) : (
                  'Submit Report'
                )}
              </Button>

              {selectedReports.length > 0 && (
                <p className="text-center text-sm text-gray-600 mt-3">
                  {selectedReports.length} issue{selectedReports.length !== 1 ? 's' : ''} selected
                </p>
              )}
            </div>
          </>
        ) : (
          /* Success State */
          <div className="p-12 text-center">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Thank You!</h2>
            <p className="text-gray-600">
              Your report has been submitted successfully. We appreciate your feedback.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
