import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';

const ProfilePage = () => {
    const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await ApiService.getUserProfile();
        const userPlusBookings = await ApiService.getUserBookings(response.user.id);
        setUser(userPlusBookings.user);
      } catch (error) {
        setError(error.response?.data?.message || error.message);
      }
    };

    fetchUserProfile();
  }, []);

  const handleLogout = () => {
    ApiService.logout();
    navigate('/home');
  };

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {user && (
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Welcome, {user.name}
        </h2>
      )}

      <div className="flex space-x-4 mb-6">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
          onClick={handleEditProfile}
        >
          Edit Profile
        </button>
        <button
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {user && (
        <div className="bg-white shadow-md rounded-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">My Profile Details</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone Number:</strong> {user.phoneNumber}</p>
        </div>
      )}

      <div className="bookings-section">
        <h3 className="text-xl font-semibold mb-4">My Booking History</h3>
        <div className="space-y-6">
          {user && user.bookings.length > 0 ? (
            user.bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-gray-100 p-4 rounded-lg shadow-md"
              >
                <p><strong>Booking Code:</strong> {booking.bookingConfirmationCode}</p>
                <p><strong>Check-in Date:</strong> {booking.checkInDate}</p>
                <p><strong>Check-out Date:</strong> {booking.checkOutDate}</p>
                <p><strong>Total Guests:</strong> {booking.totalNumOfGuest}</p>
                <p><strong>Room Type:</strong> {booking.room.roomType}</p>
                <img
  src={`http://localhost:4040${booking.room.roomPhotoUrl}`}
  alt={`Room ${booking.room.roomType}`}
  className="mt-2 rounded-md w-full max-w-md"
  onError={(e) => {
    e.target.src = '/placeholder-room.jpg';
  }}
/>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No bookings found.</p>
          )}
        </div>
      </div>
    </div>
  );
};


export default ProfilePage
