package com.Hotel.Velmor.service;

import com.Hotel.Velmor.exception.OurException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class LocalImageStorageService {

    private final String UPLOAD_DIR = "uploads/";

    public String saveImageLocally(MultipartFile photo) {
        System.out.println("=== 📁 DÉBUT SAUVEGARDE IMAGE ===");

        // Vérification que la photo n'est pas null
        if (photo == null || photo.isEmpty()) {
            System.out.println("❌ Photo est null ou vide!");
            throw new OurException("La photo est requise");
        }

        try {
            // Créer le dossier s'il n'existe pas
            Path uploadPath = Paths.get(UPLOAD_DIR);
            System.out.println("📁 Chemin upload: " + uploadPath.toAbsolutePath());

            if (!Files.exists(uploadPath)) {
                System.out.println("📁 Création du dossier uploads...");
                Files.createDirectories(uploadPath);
                System.out.println("✅ Dossier créé: " + uploadPath.toAbsolutePath());
            }

            // Générer un nom de fichier unique
            String originalFilename = photo.getOriginalFilename();
            System.out.println("📄 Nom fichier original: " + originalFilename);

            // Vérifier que le nom de fichier n'est pas null
            if (originalFilename == null) {
                originalFilename = "image";
            }

            String fileExtension = "";
            if (originalFilename.contains(".")) {
                fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
            } else {
                // Extension par défaut si non détectée
                fileExtension = ".jpg";
            }

            String uniqueFilename = UUID.randomUUID().toString() + fileExtension;
            System.out.println("🆕 Nom unique généré: " + uniqueFilename);

            // Sauvegarder le fichier
            Path filePath = uploadPath.resolve(uniqueFilename);
            System.out.println("💾 Chemin complet fichier: " + filePath.toAbsolutePath());

            System.out.println("🔄 Copie du fichier...");

            // Utiliser try-with-resources pour garantir la fermeture du stream
            try (InputStream inputStream = photo.getInputStream()) {
                Files.copy(inputStream, filePath, StandardCopyOption.REPLACE_EXISTING);
            }

            // Vérifier que le fichier a bien été créé
            if (Files.exists(filePath)) {
                long fileSize = Files.size(filePath);
                System.out.println("✅ Fichier sauvegardé avec succès! Taille: " + fileSize + " bytes");
            } else {
                System.out.println("❌ Fichier non créé!");
                throw new OurException("Échec de la sauvegarde du fichier");
            }

            String resultUrl = "/uploads/" + uniqueFilename;
            System.out.println("🔗 URL retournée: " + resultUrl);
            System.out.println("=== ✅ FIN SAUVEGARDE IMAGE - SUCCÈS ===");

            return resultUrl;

        } catch (IOException e) {
            System.out.println("=== ❌ ERREUR IO DANS SAUVEGARDE IMAGE ===");
            System.out.println("🔴 Erreur: " + e.getMessage());
            e.printStackTrace();
            throw new OurException("Impossible de sauvegarder l'image: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("=== ❌ ERREUR GÉNÉRIQUE DANS SAUVEGARDE IMAGE ===");
            System.out.println("🔴 Erreur: " + e.getMessage());
            e.printStackTrace();
            throw new OurException("Erreur lors de la sauvegarde: " + e.getMessage());
        }
    }
}