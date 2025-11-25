package com.Hotel.Velmor.controller;

import com.Hotel.Velmor.dto.Response;
import com.Hotel.Velmor.service.interfac.IBookingService;
import com.Hotel.Velmor.service.interfac.IRoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/rooms")
public class RoomController {

    @Autowired
    private IRoomService roomService;
    @Autowired
    private IBookingService iBookingService;

    @PostMapping("/add")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> addNewRoom(
            @RequestParam(value = "photo", required = false) MultipartFile photo,
            @RequestParam(value = "roomType", required = false) String roomType,
            @RequestParam(value = "roomPrice", required = false) BigDecimal roomPrice,
            @RequestParam(value = "roomDescription", required = false) String roomDescription
    ) {
        System.out.println("=== 🚀 DÉBUT ADD ROOM CONTROLLER ===");
        System.out.println("📸 Photo: " + (photo != null ? photo.getOriginalFilename() + " (" + photo.getSize() + " bytes)" : "NULL"));
        System.out.println("🏷️ RoomType: " + roomType);
        System.out.println("💰 Price: " + roomPrice);
        System.out.println("📝 Description: " + roomDescription);

        // ⚠️ CORRECTION : roomType.isBlank() était en double !
        if (photo == null || photo.isEmpty() || roomType == null || roomType.isBlank() || roomPrice == null) {
            System.out.println("❌ VALIDATION ÉCHOUÉE - Champs manquants");
            Response response = new Response();
            response.setStatusCode(400);
            response.setMessage("Please provide values for all fields (photo, roomType, roomPrice)");
            return ResponseEntity.status(response.getStatusCode()).body(response);
        }

        System.out.println("✅ Validation réussie, appel du service...");
        Response response = roomService.addNewRoom(photo, roomType, roomPrice, roomDescription);
        System.out.println("=== ✅ FIN ADD ROOM CONTROLLER - Status: " + response.getStatusCode() + " ===");

        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/update/{roomId}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> updateRoom(@PathVariable Long roomId,
                                               @RequestParam(value = "photo", required = false) MultipartFile photo,
                                               @RequestParam(value = "roomType", required = false) String roomType,
                                               @RequestParam(value = "roomPrice", required = false) BigDecimal roomPrice,
                                               @RequestParam(value = "roomDescription", required = false) String roomDescription
    ) {
        System.out.println("=== 🔄 DÉBUT UPDATE ROOM CONTROLLER ===");
        System.out.println("🆔 Room ID: " + roomId);
        System.out.println("📸 Nouvelle photo: " + (photo != null && !photo.isEmpty() ? photo.getOriginalFilename() : "Aucune"));
        System.out.println("🏷️ Nouveau type: " + roomType);
        System.out.println("💰 Nouveau prix: " + roomPrice);

        Response response = roomService.updateRoom(roomId, roomDescription, roomType, roomPrice, photo);
        System.out.println("=== ✅ FIN UPDATE ROOM CONTROLLER - Status: " + response.getStatusCode() + " ===");

        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    // ... Les autres méthodes restent identiques
    @GetMapping("/all")
    public ResponseEntity<Response> getAllRooms() {
        Response response = roomService.getAllRooms();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/types")
    public List<String> getRoomTypes() {
        return roomService.getAllRoomTypes();
    }

    @GetMapping("/room-by-id/{roomId}")
    public ResponseEntity<Response> getRoomById(@PathVariable Long roomId) {
        Response response = roomService.getRoomById(roomId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/all-available-rooms")
    public ResponseEntity<Response> getAvailableRooms() {
        Response response = roomService.getAllAvailableRooms();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/available-rooms-by-date-and-type")
    public ResponseEntity<Response> getAvailableRoomsByDateAndType(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkInDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOutDate,
            @RequestParam(required = false) String roomType
    ) {
        if (checkInDate == null || roomType == null || roomType.isBlank() || checkOutDate == null) {
            Response response = new Response();
            response.setStatusCode(400);
            response.setMessage("Please provide values for all fields(checkInDate, roomType,checkOutDate)");
            return ResponseEntity.status(response.getStatusCode()).body(response);
        }
        Response response = roomService.getAvailableRoomsByDataAndType(checkInDate, checkOutDate, roomType);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/delete/{roomId}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> deleteRoom(@PathVariable Long roomId) {
        Response response = roomService.deleteRoom(roomId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}