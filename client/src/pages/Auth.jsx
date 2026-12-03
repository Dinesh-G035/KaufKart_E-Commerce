import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuthContext } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const { login, signup, isAuthenticated } = useAuthContext();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate('/', { replace: true });
    return null;
  }

  const validate = () => {
    const newErrors = {};
    if (!isLogin && !formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    let success;
    if (isLogin) {
      success = login(formData.email, formData.password);
    } else {
      success = signup(formData.name, formData.email, formData.password);
    }
    if (success) navigate('/');
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 animate-fadeIn bg-slate-50">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-3 font-heading tracking-tight">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-sm font-medium text-slate-500">
            {isLogin ? 'Enter your details to securely sign in.' : 'Join us for a premium shopping experience.'}
          </p>
        </div>

        {/* Form Space Y 5 */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-widest pl-1">Full Name</label>
              <Input
                placeholder="e.g. Jane Doe"
                value={formData.name}
                onChange={handleChange('name')}
                error={errors.name}
                icon={FiUser}
                required
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-900 uppercase tracking-widest pl-1">Email Address</label>
            <Input
              type="email"
              placeholder="jane@example.com"
              value={formData.email}
              onChange={handleChange('email')}
              error={errors.email}
              icon={FiMail}
              required
            />
          </div>
          <div className="space-y-1 relative">
            <label className="text-xs font-bold text-slate-900 uppercase tracking-widest pl-1">Password</label>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange('password')}
              error={errors.password}
              icon={FiLock}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-[32px] text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer p-1"
            >
              {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
            </button>
          </div>

          {isLogin && (
            <div className="flex justify-end pt-1">
              <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition cursor-pointer">
                Forgot password?
              </button>
            </div>
          )}

          <Button type="submit" variant="dark" size="xl" fullWidth className="mt-4 shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-slate-900/30">
            {isLogin ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        {/* Toggle separator */}
        <div className="mt-10 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm font-medium text-slate-500">
            {isLogin ? "New to our store?" : 'Already registered?'}{' '}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setErrors({});
                setFormData({ name: '', email: '', password: '' });
              }}
              className="font-bold text-indigo-600 hover:text-indigo-700 transition cursor-pointer ml-1"
            >
              {isLogin ? 'Create an account' : 'Sign in here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
