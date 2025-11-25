package com.Hotel.Velmor.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Obtenir le chemin absolu du dossier uploads
        String uploadPath = Paths.get("").toAbsolutePath().toString() + "/uploads/";

        // Servir les fichiers uploadés
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:" + uploadPath);

        System.out.println("✅ Configuration des ressources activée: " + uploadPath);
    }
}