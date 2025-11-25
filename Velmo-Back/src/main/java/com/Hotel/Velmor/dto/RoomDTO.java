package com.Hotel.Velmor.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class RoomDTO {

    private Long id;
    private String roomType;
    private BigDecimal roomPrice;
    private String roomPhotoUrl;
    private String roomDescription;
    private List<BookingDTO> bookings;

    // ✅ AJOUTE CES SETTERS MANUELLEMENT
    public void setId(Long id) {
        this.id = id;
    }

    public void setRoomType(String roomType) {
        this.roomType = roomType;
    }

    public void setRoomPrice(BigDecimal roomPrice) {
        this.roomPrice = roomPrice;
    }

    public void setRoomPhotoUrl(String roomPhotoUrl) {
        this.roomPhotoUrl = roomPhotoUrl;
    }

    public void setRoomDescription(String roomDescription) {
        this.roomDescription = roomDescription;
    }

    public void setBookings(List<BookingDTO> bookings) {
        this.bookings = bookings;
    }

    // ✅ AJOUTE AUSSI LES GETTERS POUR ÊTRE COMPLET
    public Long getId() {
        return this.id;
    }

    public String getRoomType() {
        return this.roomType;
    }

    public BigDecimal getRoomPrice() {
        return this.roomPrice;
    }

    public String getRoomPhotoUrl() {
        return this.roomPhotoUrl;
    }

    public String getRoomDescription() {
        return this.roomDescription;
    }

    public List<BookingDTO> getBookings() {
        return this.bookings;
    }
}