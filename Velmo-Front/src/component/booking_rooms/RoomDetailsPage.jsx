import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';


const RoomDetailsPage = () => {
    const navigate = useNavigate();
  const { roomId } = useParams();
  const [roomDetails, setRoomDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [numAdults, setNumAdults] = useState(1);
  const [numChildren, setNumChildren] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalGuests, setTotalGuests] = useState(1);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [userId, setUserId] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await ApiService.getRoomById(roomId);
        setRoomDetails(response.room);
        const userProfile = await ApiService.getUserProfile();
        setUserId(userProfile.user.id);
      } catch (error) {
        setError(error.response?.data?.message || error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [roomId]);

  const handleConfirmBooking = async () => {
    if (!checkInDate || !checkOutDate) {
      setErrorMessage('Please select check-in and check-out dates.');
      setTimeout(() => setErrorMessage(''), 5000);
      return;
    }
    if (isNaN(numAdults) || numAdults < 1 || isNaN(numChildren) || numChildren < 0) {
      setErrorMessage('Please enter valid numbers for adults and children.');
      setTimeout(() => setErrorMessage(''), 5000);
      return;
    }

    const oneDay = 24 * 60 * 60 * 1000;
    const totalDays = Math.round(Math.abs((new Date(checkOutDate) - new Date(checkInDate)) / oneDay)) + 1;

    setTotalGuests(numAdults + numChildren);
    setTotalPrice(roomDetails.roomPrice * totalDays);
  };

  const acceptBooking = async () => {
    try {
      const formattedCheckInDate = new Date(checkInDate.getTime() - (checkInDate.getTimezoneOffset() * 60000)).toISOString().split('T')[0];
      const formattedCheckOutDate = new Date(checkOutDate.getTime() - (checkOutDate.getTimezoneOffset() * 60000)).toISOString().split('T')[0];

      const booking = {
        checkInDate: formattedCheckInDate,
        checkOutDate: formattedCheckOutDate,
        numOfAdults: numAdults,
        numOfChildren: numChildren
      };

      const response = await ApiService.bookRoom(roomId, userId, booking);
      if (response.statusCode === 200) {
        setConfirmationCode(response.bookingConfirmationCode);
        setShowMessage(true);
        setTimeout(() => {
          setShowMessage(false);
          navigate('/rooms');
        }, 10000);
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || error.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  if (isLoading) return <p className="text-center text-gray-600 mt-10">Loading room details...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
  if (!roomDetails) return <p className="text-center text-gray-500 mt-10">Room not found.</p>;

  const { roomType, roomPrice, roomPhotoUrl, description, bookings } = roomDetails;
  return (
     <div className="max-w-4xl mx-auto px-4 py-8">
      {showMessage && (
        <div className="mb-4 p-4 bg-green-100 text-green-800 rounded-md">
          Booking successful! Confirmation code: <strong>{confirmationCode}</strong>. An SMS and email have been sent.
        </div>
      )}
      {errorMessage && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
          {errorMessage}
        </div>
      )}

      <h2 className="text-3xl font-bold mb-6 text-center">Room Details</h2>

<img 
  src={`http://localhost:4040${roomPhotoUrl}`} 
  alt={roomType} 
  className="w-full rounded-lg mb-6 shadow" 
  onError={(e) => {
    e.target.src = '/placeholder-image.jpg'; // Image de secours
  }}
/>
      <div className="space-y-2 mb-8">
        <h3 className="text-xl font-semibold">{roomType}</h3>
        <p className="text-lg text-gray-700">Price: ${roomPrice} / night</p>
        <p className="text-gray-600">{description}</p>
      </div>

      {bookings?.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-2">Existing Bookings</h3>
          <ul className="space-y-1">
            {bookings.map((booking, i) => (
              <li key={booking.id} className="text-sm text-gray-700">
                <span className="font-semibold">Booking {i + 1}:</span> {booking.checkInDate} - {booking.checkOutDate}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-4 mb-6">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          onClick={() => setShowDatePicker(true)}
        >
          Book Now
        </button>
        <button
          className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 transition"
          onClick={() => setShowDatePicker(false)}
        >
          Go Back
        </button>
      </div>

      {showDatePicker && (
        <div className="bg-gray-100 p-6 rounded-lg shadow space-y-4 mb-6">
          <div className="flex gap-4 flex-wrap">
            <DatePicker
              className="p-2 border rounded w-full sm:w-1/2"
              selected={checkInDate}
              onChange={(date) => setCheckInDate(date)}
              selectsStart
              startDate={checkInDate}
              endDate={checkOutDate}
              placeholderText="Check-in Date"
              dateFormat="dd/MM/yyyy"
            />
            <DatePicker
              className="p-2 border rounded w-full sm:w-1/2"
              selected={checkOutDate}
              onChange={(date) => setCheckOutDate(date)}
              selectsEnd
              startDate={checkInDate}
              endDate={checkOutDate}
              minDate={checkInDate}
              placeholderText="Check-out Date"
              dateFormat="dd/MM/yyyy"
            />
          </div>

          <div className="flex gap-4 flex-wrap">
            <div className="flex flex-col w-full sm:w-1/2">
              <label className="mb-1 text-sm">Adults:</label>
              <input
                type="number"
                min="1"
                value={numAdults}
                onChange={(e) => setNumAdults(parseInt(e.target.value))}
                className="p-2 border rounded"
              />
            </div>
            <div className="flex flex-col w-full sm:w-1/2">
              <label className="mb-1 text-sm">Children:</label>
              <input
                type="number"
                min="0"
                value={numChildren}
                onChange={(e) => setNumChildren(parseInt(e.target.value))}
                className="p-2 border rounded"
              />
            </div>
          </div>

          <button
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            onClick={handleConfirmBooking}
          >
            Confirm Booking
          </button>
        </div>
      )}

      {totalPrice > 0 && (
        <div className="p-6 bg-blue-50 rounded shadow-md space-y-2">
          <p className="text-lg font-semibold">Total Price: ${totalPrice}</p>
          <p className="text-sm text-gray-600">Total Guests: {totalGuests}</p>
          <button
            onClick={acceptBooking}
            className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
          >
            Accept Booking
          </button>
        </div>
      )}
    </div>
  );
};

export default RoomDetailsPage
