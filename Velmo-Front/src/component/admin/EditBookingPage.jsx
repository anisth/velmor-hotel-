import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';

const EditBookingPage = () => {
    const navigate = useNavigate();
    const { bookingCode } = useParams();
    const [bookingDetails, setBookingDetails] = useState(null); // State variable for booking details
    const [error, setError] = useState(null); // Track any errors
    const [success, setSuccessMessage] = useState(null); // Track any errors



    useEffect(() => {
        const fetchBookingDetails = async () => {
            try {
                const response = await ApiService.getBookingByConfirmationCode(bookingCode);
                setBookingDetails(response.booking);
            } catch (error) {
                setError(error.message);
            }
        };

        fetchBookingDetails();
    }, [bookingCode]);


    const acheiveBooking = async (bookingId) => {
        if (!window.confirm('Are you sure you want to Acheive this booking?')) {
            return; // Do nothing if the user cancels
        }

        try {
            const response = await ApiService.cancelBooking(bookingId);
            if (response.statusCode === 200) {
                setSuccessMessage("The boking was Successfully Acheived")
                
                setTimeout(() => {
                    setSuccessMessage('');
                    navigate('/admin/manage-bookings');
                }, 3000);
            }
        } catch (error) {
            setError(error.response?.data?.message || error.message);
            setTimeout(() => setError(''), 5000);
        }
    };
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Booking Details</h2>

            {error && <p className="text-red-500 font-semibold mb-4">{error}</p>}
            {success && <p className="text-green-600 font-semibold mb-4">{success}</p>}

            {bookingDetails && (
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-semibold text-blue-600 mb-2">General Info</h3>
                        <p><strong>Confirmation Code:</strong> {bookingDetails.bookingConfirmationCode}</p>
                        <p><strong>Check-in Date:</strong> {bookingDetails.checkInDate}</p>
                        <p><strong>Check-out Date:</strong> {bookingDetails.checkOutDate}</p>
                        <p><strong>Adults:</strong> {bookingDetails.numOfAdults}</p>
                        <p><strong>Children:</strong> {bookingDetails.numOfChildren}</p>
                        <p><strong>Guest Email:</strong> {bookingDetails.guestEmail}</p>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="text-xl font-semibold text-blue-600 mb-2">Booker Details</h3>
                        <p><strong>Name:</strong> {bookingDetails.user.name}</p>
                        <p><strong>Email:</strong> {bookingDetails.user.email}</p>
                        <p><strong>Phone:</strong> {bookingDetails.user.phoneNumber}</p>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="text-xl font-semibold text-blue-600 mb-2">Room Details</h3>
                        <p><strong>Type:</strong> {bookingDetails.room.roomType}</p>
                        <p><strong>Price:</strong> ${bookingDetails.room.roomPrice}</p>
                        <p><strong>Description:</strong> {bookingDetails.room.roomDescription}</p>
                        <img
    src={`http://localhost:4040${bookingDetails.room.roomPhotoUrl}`}
    alt={`Chambre ${bookingDetails.room.roomType}`}
    className="mt-4 w-full max-w-sm rounded shadow"
    onError={(e) => {
        e.target.src = '/placeholder-room.jpg';
    }}
/>
                    </div>

                    <div className="mt-6">
                        <button
                            onClick={() => acheiveBooking(bookingDetails.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded shadow"
                        >
                            Acheive Booking
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EditBookingPage
