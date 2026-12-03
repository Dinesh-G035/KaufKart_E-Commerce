import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiUser, FiMail, FiArrowLeft, FiEdit2, FiLogOut, FiCamera, FiCheck, FiX } from 'react-icons/fi';
import { useAuthContext } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, logout, updateProfile } = useAuthContext();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [previewAvatar, setPreviewAvatar] = useState(user?.avatar || null);

  // Redirect if not authenticated
  if (!user) {
    return (
      <div className="container-custom py-16 md:py-24 animate-fadeIn min-h-[60vh] flex flex-col items-center justify-center">
        <EmptyState
          icon={FiUser}
          title="Please log in to view your profile"
          message="Sign in to manage your account details and preferences."
          actionLabel="Go to Login"
          onAction={() => navigate('/auth')}
        />
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    
    // Update the profile in the context
    const updateSuccess = updateProfile({
      name: formData.name.trim(),
      email: formData.email.trim(),
      avatar: previewAvatar,
    });

    if (updateSuccess) {
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } else {
      toast.error('Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 md:py-16 animate-fadeIn">
      <div className="container-custom">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <Link to="/">
            <Button variant="outline" size="md" icon={FiArrowLeft}>
              Back
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading tracking-tight">My Profile</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Profile Summary Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-8 sticky top-24">
              <div className="text-center">
                {/* Avatar */}
                <div className="relative inline-block mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                    {previewAvatar ? (
                      <img
                        src={previewAvatar}
                        alt={formData.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      formData.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  {isEditing && (
                    <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 cursor-pointer shadow-lg transition-colors">
                      <FiCamera className="w-4 h-4" />
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* User Info Display (when not editing) */}
                {!isEditing && (
                  <>
                    <h2 className="text-2xl font-bold text-slate-900 mb-1">{user.name}</h2>
                    <p className="text-sm text-slate-500 mb-6">{user.email}</p>
                    <div className="space-y-3">
                      <Button
                        onClick={() => setIsEditing(true)}
                        className="w-full"
                        icon={FiEdit2}
                      >
                        Edit Profile
                      </Button>
                      <Button
                        onClick={handleLogout}
                        variant="outline"
                        className="w-full text-rose-600 hover:bg-rose-50"
                        icon={FiLogOut}
                      >
                        Logout
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            {!isEditing && (
              <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-8 space-y-8">
                {/* Account Information */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <FiUser className="w-5 h-5 text-blue-600" />
                    Account Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-500">Full Name</p>
                        <p className="text-base font-semibold text-slate-900 mt-1">{user.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-500">Email Address</p>
                        <p className="text-base font-semibold text-slate-900 mt-1">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-500">User ID</p>
                        <p className="text-base font-mono font-semibold text-slate-900 mt-1">{user.id}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="border-t pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Account Status</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Status</p>
                      <p className="text-lg font-bold text-blue-900 mt-2">Active</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-xs font-medium text-green-600 uppercase tracking-wide">Member Since</p>
                      <p className="text-lg font-bold text-green-900 mt-2">{new Date(user.id).getFullYear()}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Edit Form */}
            {isEditing && (
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Edit Profile</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      icon={FiUser}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      icon={FiMail}
                    />
                  </div>

                  <div className="border-t pt-6 flex gap-3">
                    <Button
                      onClick={handleSaveProfile}
                      className="flex-1"
                      icon={FiCheck}
                    >
                      Save Changes
                    </Button>
                    <Button
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({
                          name: user.name,
                          email: user.email,
                        });
                        setPreviewAvatar(user.avatar || null);
                      }}
                      variant="outline"
                      className="flex-1"
                      icon={FiX}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
