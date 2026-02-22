import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Volume2, Eye, Type, Bell } from 'lucide-react';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

export function SettingsScreen() {
  const navigate = useNavigate();
  const [textToSpeech, setTextToSpeech] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleTextToSpeechToggle = () => {
    setTextToSpeech(!textToSpeech);
    if (!textToSpeech) {
      // Simulate TTS announcement
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance('Text to speech enabled');
        window.speechSynthesis.speak(utterance);
      }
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
        <h1 className="text-2xl font-bold mb-1">Settings</h1>
        <p className="text-green-100 text-sm">Customize your app experience</p>
      </div>

      {/* Accessibility Settings */}
      <div className="px-6 -mt-6 mb-6">
        <Card className="p-5 bg-white shadow-xl border-0">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Accessibility</h2>
          
          <div className="space-y-4">
            {/* Text-to-Speech Toggle */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Volume2 className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <Label htmlFor="tts" className="text-sm font-semibold text-gray-800 cursor-pointer">
                    Text-to-Speech (PWD)
                  </Label>
                  <p className="text-xs text-gray-500">Read screen content aloud</p>
                </div>
              </div>
              <Switch
                id="tts"
                checked={textToSpeech}
                onCheckedChange={handleTextToSpeechToggle}
              />
            </div>

            {/* Large Text */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Type className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <Label htmlFor="large-text" className="text-sm font-semibold text-gray-800 cursor-pointer">
                    Large Text
                  </Label>
                  <p className="text-xs text-gray-500">Increase font size</p>
                </div>
              </div>
              <Switch
                id="large-text"
                checked={largeText}
                onCheckedChange={setLargeText}
              />
            </div>

            {/* High Contrast */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Eye className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <Label htmlFor="high-contrast" className="text-sm font-semibold text-gray-800 cursor-pointer">
                    High Contrast
                  </Label>
                  <p className="text-xs text-gray-500">Enhance visibility</p>
                </div>
              </div>
              <Switch
                id="high-contrast"
                checked={highContrast}
                onCheckedChange={setHighContrast}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Notification Settings */}
      <div className="px-6 mb-6">
        <Card className="p-5 bg-white border-0 shadow-md">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Notifications</h2>
          
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Bell className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <Label htmlFor="notifications" className="text-sm font-semibold text-gray-800 cursor-pointer">
                  Trip Updates
                </Label>
                <p className="text-xs text-gray-500">Get notified about trip status</p>
              </div>
            </div>
            <Switch
              id="notifications"
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>
        </Card>
      </div>

      {/* Info Card */}
      <div className="px-6 mb-6">
        <Card className="p-4 bg-green-50 border border-green-200">
          <p className="text-sm text-green-900">
            <span className="font-semibold">PWD Support:</span> Baliwag Transit is committed to providing accessible transportation services for all passengers.
          </p>
        </Card>
      </div>
    </>
  );
}
