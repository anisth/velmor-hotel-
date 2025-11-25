package com.Hotel.Velmor.controller;

import com.Hotel.Velmor.dto.LoginRequest;
import com.Hotel.Velmor.dto.Response;
import com.Hotel.Velmor.entity.User;
import com.Hotel.Velmor.service.interfac.IUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private IUserService userService;

    @PostMapping("/register")
    public ResponseEntity<Response> register(@RequestBody User user) {
        try {
            Response response = userService.register(user);

            // Vérification si la réponse est nulle
            if (response == null) {
                Response errorResponse = new Response();
                errorResponse.setStatusCode(HttpStatus.INTERNAL_SERVER_ERROR.value());
                errorResponse.setMessage("Erreur interne du serveur");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
            }

            // Utilisation du status code de la réponse
            return ResponseEntity.status(response.getStatusCode()).body(response);

        } catch (Exception e) {
            Response errorResponse = new Response();
            errorResponse.setStatusCode(HttpStatus.BAD_REQUEST.value());
            errorResponse.setMessage("Erreur lors de l'inscription: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Response> login(@RequestBody LoginRequest loginRequest) {
        try {
            Response response = userService.login(loginRequest);

            // Vérification si la réponse est nulle
            if (response == null) {
                Response errorResponse = new Response();
                errorResponse.setStatusCode(HttpStatus.INTERNAL_SERVER_ERROR.value());
                errorResponse.setMessage("Erreur interne du serveur");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
            }

            // Utilisation du status code de la réponse
            return ResponseEntity.status(response.getStatusCode()).body(response);

        } catch (Exception e) {
            Response errorResponse = new Response();
            errorResponse.setStatusCode(HttpStatus.UNAUTHORIZED.value());
            errorResponse.setMessage("Erreur de connexion: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
        }
    }
}