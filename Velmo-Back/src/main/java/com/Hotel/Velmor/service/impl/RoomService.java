package com.Hotel.Velmor.service.impl;

import com.Hotel.Velmor.dto.Response;
import com.Hotel.Velmor.dto.RoomDTO;
import com.Hotel.Velmor.entity.Room;
import com.Hotel.Velmor.exception.OurException;
import com.Hotel.Velmor.repo.BookingRepository;
import com.Hotel.Velmor.repo.RoomRepository;
import com.Hotel.Velmor.service.LocalImageStorageService;
import com.Hotel.Velmor.service.interfac.IRoomService;
import com.Hotel.Velmor.utils.Utils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class RoomService implements IRoomService {

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private LocalImageStorageService localImageStorageService;

    @Override
    public Response addNewRoom(MultipartFile photo, String roomType, BigDecimal roomPrice, String description) {
        Response response = new Response();
        System.out.println("=== 🚀 DÉBUT ADD NEW ROOM ===");

        try {
            // Validation des paramètres requis
            if (photo == null || photo.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("La photo est obligatoire");
                System.out.println("❌ Photo manquante!");
                return response;
            }

            if (roomType == null || roomType.trim().isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Le type de chambre est obligatoire");
                System.out.println("❌ RoomType manquant!");
                return response;
            }

            if (roomPrice == null || roomPrice.compareTo(BigDecimal.ZERO) <= 0) {
                response.setStatusCode(400);
                response.setMessage("Le prix doit être supérieur à 0");
                System.out.println("❌ Prix invalide!");
                return response;
            }

            // AJOUT DE LA VALIDATION POUR LA DESCRIPTION
            if (description == null || description.trim().isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("La description est obligatoire");
                System.out.println("❌ Description manquante!");
                return response;
            }

            System.out.println("📸 Photo reçue - Nom: " + photo.getOriginalFilename());
            System.out.println("📸 Photo taille: " + photo.getSize() + " bytes");
            System.out.println("📸 Photo contentType: " + photo.getContentType());
            System.out.println("🏷️ RoomType: " + roomType);
            System.out.println("💰 Price: " + roomPrice);
            System.out.println("📝 Description: " + description);
            System.out.println("📝 Description length: " + description.length());

            // Sauvegarder l'image
            System.out.println("🔄 Appel de localImageStorageService.saveImageLocally...");
            String imageUrl = localImageStorageService.saveImageLocally(photo);
            System.out.println("✅ URL image générée: " + imageUrl);

            // Créer et sauvegarder la chambre
            Room room = new Room();
            room.setRoomPhotoUrl(imageUrl);
            room.setRoomType(roomType);
            room.setRoomPrice(roomPrice);
            room.setRoomDescription(description.trim()); // CORRECTION ICI - utilisation directe de description

            System.out.println("💾 Sauvegarde en base...");
            Room savedRoom = roomRepository.save(room);
            System.out.println("💾 Chambre sauvegardée ID: " + savedRoom.getId());

            RoomDTO roomDTO = Utils.mapRoomEntityToRoomDTO(savedRoom);

            response.setStatusCode(200);
            response.setMessage("Chambre ajoutée avec succès !");
            response.setRoom(roomDTO);

            System.out.println("=== ✅ FIN ADD NEW ROOM - SUCCÈS ===");

        } catch (OurException e) {
            System.out.println("=== ❌ OUR EXCEPTION DANS ADD NEW ROOM ===");
            System.out.println("🔴 Message d'erreur: " + e.getMessage());
            response.setStatusCode(400);
            response.setMessage(e.getMessage());
        } catch (Exception e) {
            System.out.println("=== ❌ ERREUR GÉNÉRIQUE DANS ADD NEW ROOM ===");
            System.out.println("🔴 Message d'erreur: " + e.getMessage());
            System.out.println("🔴 Type d'erreur: " + e.getClass().getSimpleName());
            e.printStackTrace();

            response.setStatusCode(500);
            response.setMessage("Erreur lors de l'ajout de la chambre: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateRoom(Long roomId, String description, String roomType, BigDecimal roomPrice, MultipartFile photo) {
        Response response = new Response();
        System.out.println("=== 🔄 DÉBUT UPDATE ROOM ===");

        try {
            String imageUrl = null;
            if (photo != null && !photo.isEmpty()) {
                System.out.println("📸 Nouvelle photo fournie pour l'update");
                imageUrl = localImageStorageService.saveImageLocally(photo);
                System.out.println("✅ Nouvelle URL image: " + imageUrl);
            } else {
                System.out.println("📸 Aucune nouvelle photo fournie");
            }

            Room room = roomRepository.findById(roomId)
                    .orElseThrow(() -> new OurException("Chambre non trouvée avec ID: " + roomId));

            System.out.println("📝 Mise à jour des champs...");
            if (roomType != null && !roomType.trim().isEmpty()) {
                room.setRoomType(roomType);
                System.out.println("🏷️ RoomType mis à jour: " + roomType);
            }
            if (roomPrice != null && roomPrice.compareTo(BigDecimal.ZERO) > 0) {
                room.setRoomPrice(roomPrice);
                System.out.println("💰 Price mis à jour: " + roomPrice);
            }
            if (description != null && !description.trim().isEmpty()) {
                room.setRoomDescription(description.trim()); // CORRECTION ICI - validation améliorée
                System.out.println("📝 Description mise à jour");
            } else if (description != null) {
                System.out.println("⚠️ Description vide fournie, conservation de l'ancienne");
            }
            if (imageUrl != null) {
                room.setRoomPhotoUrl(imageUrl);
                System.out.println("🖼️ Photo mise à jour: " + imageUrl);
            }

            Room updatedRoom = roomRepository.save(room);
            RoomDTO roomDTO = Utils.mapRoomEntityToRoomDTO(updatedRoom);

            response.setStatusCode(200);
            response.setMessage("Chambre mise à jour avec succès");
            response.setRoom(roomDTO);

            System.out.println("=== ✅ FIN UPDATE ROOM - SUCCÈS ===");

        } catch (OurException e) {
            System.out.println("=== ❌ OUR EXCEPTION DANS UPDATE ROOM ===");
            System.out.println("🔴 Message: " + e.getMessage());
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        } catch (Exception e) {
            System.out.println("=== ❌ ERREUR GÉNÉRIQUE DANS UPDATE ROOM ===");
            System.out.println("🔴 Message: " + e.getMessage());
            e.printStackTrace();
            response.setStatusCode(500);
            response.setMessage("Erreur lors de la mise à jour: " + e.getMessage());
        }
        return response;
    }

    @Override
    public List<String> getAllRoomTypes() {
        return roomRepository.findDistinctRoomTypes();
    }

    @Override
    public Response getAllRooms() {
        Response response = new Response();
        try {
            List<Room> roomList = roomRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
            List<RoomDTO> roomDTOList = Utils.mapRoomListEntityToRoomListDTO(roomList);
            response.setStatusCode(200);
            response.setMessage("Liste des chambres récupérée avec succès");
            response.setRoomList(roomDTOList);
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Erreur lors de la récupération des chambres: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response deleteRoom(Long roomId) {
        Response response = new Response();
        try {
            Room room = roomRepository.findById(roomId)
                    .orElseThrow(() -> new OurException("Chambre non trouvée"));
            roomRepository.deleteById(roomId);
            response.setStatusCode(200);
            response.setMessage("Chambre supprimée avec succès");
        } catch (OurException e) {
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Erreur lors de la suppression: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getRoomById(Long roomId) {
        Response response = new Response();
        try {
            Room room = roomRepository.findById(roomId)
                    .orElseThrow(() -> new OurException("Chambre non trouvée"));
            RoomDTO roomDTO = Utils.mapRoomEntityToRoomDTOPlusBookings(room);
            response.setStatusCode(200);
            response.setMessage("Chambre récupérée avec succès");
            response.setRoom(roomDTO);
        } catch (OurException e) {
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Erreur lors de la récupération: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAvailableRoomsByDataAndType(LocalDate checkInDate, LocalDate checkOutDate, String roomType) {
        Response response = new Response();
        try {
            List<Room> availableRooms = roomRepository.findAvailableRoomsByDatesAndTypes(checkInDate, checkOutDate, roomType);
            List<RoomDTO> roomDTOList = Utils.mapRoomListEntityToRoomListDTO(availableRooms);
            response.setStatusCode(200);
            response.setMessage("Chambres disponibles récupérées avec succès");
            response.setRoomList(roomDTOList);
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Erreur lors de la recherche: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAllAvailableRooms() {
        Response response = new Response();
        try {
            List<Room> roomList = roomRepository.getAllAvailableRooms();
            List<RoomDTO> roomDTOList = Utils.mapRoomListEntityToRoomListDTO(roomList);
            response.setStatusCode(200);
            response.setMessage("Chambres disponibles récupérées avec succès");
            response.setRoomList(roomDTOList);
        } catch (OurException e) {
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Erreur lors de la récupération: " + e.getMessage());
        }
        return response;
    }
}