package com.harshal.ecommerce.service;

import com.harshal.ecommerce.entity.Users;
import com.harshal.ecommerce.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepo repo;

    @Autowired
    private PasswordEncoder encoder;


    public Users register(Users user) {
        user.setPassword(
                encoder.encode(user.getPassword())
        );

        if(repo.findByUsername( user.getUsername()) != null )
        {
            throw new RuntimeException("Username already exists");
        }

        return repo.save(user);
    }
}
