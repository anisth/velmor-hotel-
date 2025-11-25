package com.Hotel.Velmor.service;

import com.Hotel.Velmor.exception.OurException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class AWS3Service {

    private final String UPLOAD_DIR = "uploads/";

    public String saveImageToS3(MultipartFile photo) {
        try {
            // 🔄 CHANGEMENT: Utiliser le stockage local au lieu de AWS S3

            // Créer le dossier uploads s'il n'existe pas
            Path uploadPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // Générer un nom de fichier unique
            String originalFilename = photo.getOriginalFilename();
            String fileExtension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String uniqueFilename = UUID.randomUUID().toString() + fileExtension;

            // Sauvegarder le fichier localement
            Path filePath = uploadPath.resolve(uniqueFilename);
            Files.copy(photo.getInputStream(), filePath);

            System.out.println("✅ Image sauvegardée localement: " + uniqueFilename);

            // Retourner le chemin d'accès local
            return "/uploads/" + uniqueFilename;

        } catch (IOException e) {
            e.printStackTrace();
            throw new OurException("Unable to upload image: " + e.getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            throw new OurException("Error processing image: " + e.getMessage());
        }
    }
}