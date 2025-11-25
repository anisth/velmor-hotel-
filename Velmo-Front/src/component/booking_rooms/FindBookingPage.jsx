import React, { useState } from 'react';
import ApiService from '../../service/ApiService';

const FindBookingPage = () => {
    const [confirmationCode, setConfirmationCode] = useState('');
  const [bookingDetails, setBookingDetails] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!confirmationCode.trim()) {
      setError("Please enter a booking confirmation code");
      setTimeout(() => setError(''), 5000);
      return;
    }
    try {
      const response = await ApiService.getBookingByConfirmationCode(confirmationCode);
      setBookingDetails(response.booking);
      setError(null);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      setTimeout(() => setError(''), 5000);
    }
  };
  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Find Your Booking</h2>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-6">
        <input
          type="text"
          placeholder="Enter confirmation code"
          value={confirmationCode}
          onChange={(e) => setConfirmationCode(e.target.value)}
          className="w-full sm:w-2/3 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Find
        </button>
      </div>

      {error && (
        <p className="text-red-600 text-center mb-4">{error}</p>
      )}

      {bookingDetails && (
        <div className="bg-gray-50 p-6 rounded-lg shadow mt-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Booking Details</h3>
            <p><strong>Confirmation Code:</strong> {bookingDetails.bookingConfirmationCode}</p>
            <p><strong>Check-in Date:</strong> {bookingDetails.checkInDate}</p>
            <p><strong>Check-out Date:</strong> {bookingDetails.checkOutDate}</p>
            <p><strong>Adults:</strong> {bookingDetails.numOfAdults}</p>
            <p><strong>Children:</strong> {bookingDetails.numOfChildren}</p>
          </div>

          <hr />

          <div>
            <h3 className="text-xl font-semibold mb-2">Booker Details</h3>
            <p><strong>Name:</strong> {bookingDetails.user.name}</p>
            <p><strong>Email:</strong> {bookingDetails.user.email}</p>
            <p><strong>Phone:</strong> {bookingDetails.user.phoneNumber}</p>
          </div>

          <hr />

          <div>
            <h3 className="text-xl font-semibold mb-2">Room Details</h3>
            <p><strong>Room Type:</strong> {bookingDetails.room.roomType}</p>
            <img
  src={`http://localhost:4040${bookingDetails.room.roomPhotoUrl}`}
  alt={`Room ${bookingDetails.room.roomType}`}
  className="mt-2 max-w-md w-full h-auto rounded shadow"
  onError={(e) => {
    e.target.src = '/placeholder-room.jpg';
  }}
/>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindBookingPage
