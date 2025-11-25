package com.Hotel.Velmor.service.interfac;

import com.Hotel.Velmor.dto.LoginRequest;
import com.Hotel.Velmor.dto.Response;
import com.Hotel.Velmor.entity.User;

public interface IUserService {

    Response register(User user);

    Response login(LoginRequest loginRequest);

    Response getAllUsers();

    Response getUserBookingHistory(String userId);

    Response deleteUser(String userId);

    Response getUserById(String userId);

    Response getMyInfo(String email);
}
