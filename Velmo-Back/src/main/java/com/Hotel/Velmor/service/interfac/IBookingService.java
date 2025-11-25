package com.Hotel.Velmor.service.interfac;

import com.Hotel.Velmor.dto.Response;
import com.Hotel.Velmor.entity.Booking;

public interface IBookingService {


    Response saveBooking(Long roomId, Long userId, Booking bookingRequest);

    Response findBookingByConfirmationCode(String confirmationCode);

    Response getAllBookings();

    Response cancelBooking(Long bookingId);
}
