import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, User, Phone, Mail, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';

export function SignUpScreen() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    password: ''
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.mobileNumber || !formData.password) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (!agreedToTerms) {
      alert('Please agree to the Terms of Service and Privacy Policy');
      return;
    }
    
    // Simulate sign up
    alert('Account created successfully!');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] h-[800px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto flex items-center justify-center p-6">
          <div className="w-full py-8">
        
            {/* Header Section */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Create an Account</h1>
              <p className="text-gray-600 text-sm leading-relaxed">
                Join us for faster bookings<br />and cargo tracking
              </p>
            </div>

            {/* Sign Up Form Card */}
            <Card className="p-6 bg-white shadow-xl border-0 mb-6">
              <form onSubmit={handleSignUp}>
                
                {/* Full Name */}
                <div className="mb-5">
                  <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700 mb-2 block">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Juan Dela Cruz"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className="pl-12 pr-4 py-6 text-base border-2 border-gray-200 rounded-xl focus:border-green-700"
                    />
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="mb-5">
                  <Label htmlFor="mobileNumber" className="text-sm font-semibold text-gray-700 mb-2 block">
                    Mobile Number <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="mobileNumber"
                      type="tel"
                      placeholder="09XX-XXX-XXXX"
                      value={formData.mobileNumber}
                      onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                      className="pl-12 pr-4 py-6 text-base border-2 border-gray-200 rounded-xl focus:border-green-700"
                    />
                  </div>
                </div>

                {/* Email Address (Optional) */}
                <div className="mb-5">
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-2 block">
                    Email Address <span className="text-gray-400 text-xs">(Optional)</span>
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-12 pr-4 py-6 text-base border-2 border-gray-200 rounded-xl focus:border-green-700"
                    />
                  </div>
                </div>

                {/* Create Password */}
                <div className="mb-5">
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-700 mb-2 block">
                    Create Password <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Minimum 8 characters"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="pl-12 pr-12 py-6 text-base border-2 border-gray-200 rounded-xl focus:border-green-700"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Terms and Conditions Checkbox */}
                <div className="mb-6">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                      className="mt-1"
                    />
                    <Label htmlFor="terms" className="text-xs text-gray-600 leading-relaxed cursor-pointer">
                      I agree to the{' '}
                      <button
                        type="button"
                        onClick={() => alert('Terms of Service')}
                        className="text-green-700 hover:text-green-800 font-semibold"
                      >
                        Terms of Service
                      </button>
                      {' '}and{' '}
                      <button
                        type="button"
                        onClick={() => alert('Privacy Policy')}
                        className="text-green-700 hover:text-green-800 font-semibold"
                      >
                        Privacy Policy
                      </button>
                    </Label>
                  </div>
                </div>

                {/* Create Account Button */}
                <Button
                  type="submit"
                  className="w-full bg-green-700 hover:bg-green-800 text-white py-6 rounded-xl font-semibold text-lg shadow-lg"
                >
                  Create Account
                </Button>
              </form>
            </Card>

            {/* Log In Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-green-700 hover:text-green-800 font-semibold"
                >
                  Log In
                </button>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}