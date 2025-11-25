import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';

const EditProfilePage = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await ApiService.getUserProfile();
                setUser(response.user);
            } catch (error) {
                setError(error.message);
            }
        };

        fetchUserProfile();
    }, []);

    const handleDeleteProfile = async () => {
        if (!window.confirm('Are you sure you want to delete your account?')) {
            return;
        }
        try {
            await ApiService.deleteUser(user.id);
            navigate('/signup');
        } catch (error) {
            setError(error.message);
        }
    };

  return (
 <div className="max-w-xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Edit Profile</h2>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {user && (
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="mb-4">
            <p><strong className="text-gray-700">Name:</strong> {user.name}</p>
            <p><strong className="text-gray-700">Email:</strong> {user.email}</p>
            <p><strong className="text-gray-700">Phone Number:</strong> {user.phoneNumber}</p>
          </div>

          <button
            onClick={handleDeleteProfile}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
          >
            Delete Profile
          </button>
        </div>
      )}
    </div>
  );
};

export default EditProfilePage
