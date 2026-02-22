import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

export function LoginScreen() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [mobileOrEmail, setMobileOrEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!mobileOrEmail || !password) {
      alert('Please fill in all fields');
      return;
    }
    
    // Simulate login
    alert('Login successful!');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] h-[800px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto flex items-center justify-center p-6">
          <div className="w-full">
        
            {/* Logo and Welcome Section */}
            <div className="text-center mb-8">
              <div className="bg-green-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl font-bold">B</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
              <p className="text-gray-600 text-sm">Log in to continue your journey</p>
            </div>

            {/* Login Form Card */}
            <Card className="p-6 bg-white shadow-xl border-0 mb-6">
              <form onSubmit={handleLogin}>
                
                {/* Mobile Number or Email */}
                <div className="mb-5">
                  <Label htmlFor="mobile-email" className="text-sm font-semibold text-gray-700 mb-2 block">
                    Mobile Number or Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="mobile-email"
                      type="text"
                      placeholder="09XX-XXX-XXXX or email@example.com"
                      value={mobileOrEmail}
                      onChange={(e) => setMobileOrEmail(e.target.value)}
                      className="pl-12 pr-4 py-6 text-base border-2 border-gray-200 rounded-xl focus:border-green-700"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-3">
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-700 mb-2 block">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                {/* Forgot Password Link */}
                <div className="text-right mb-6">
                  <button
                    type="button"
                    onClick={() => alert('Password reset link will be sent to your email/mobile')}
                    className="text-sm text-green-700 hover:text-green-800 font-semibold"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Log In Button */}
                <Button
                  type="submit"
                  className="w-full bg-green-700 hover:bg-green-800 text-white py-6 rounded-xl font-semibold text-lg shadow-lg"
                >
                  Log In
                </Button>
              </form>
            </Card>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/signup')}
                  className="text-green-700 hover:text-green-800 font-semibold"
                >
                  Sign Up
                </button>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}