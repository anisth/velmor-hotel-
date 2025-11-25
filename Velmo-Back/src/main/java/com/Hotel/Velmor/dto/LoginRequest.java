package com.Hotel.Velmor.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {

    @NotBlank(message = "Email is Required")
    private String email;

    @NotBlank(message = "password is Required")
    private String password;

    // ✅ AJOUTE CES GETTERS MANUELLEMENT
    public String getEmail() {
        return this.email;
    }

    public String getPassword() {
        return this.password;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}