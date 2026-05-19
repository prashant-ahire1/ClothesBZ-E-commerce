package com.clothesBZ.server.auth.Services;

import com.clothesBZ.server.auth.Entities.User;
import com.clothesBZ.server.auth.Repo.UserDetailsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailService implements UserDetailsService {

    @Autowired
    public UserDetailsRepo userDetailsRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userDetailsRepo.findByEmail(username);
        if(null == user){
            throw new UsernameNotFoundException("User not found with username" + username);
        }
        return user;
    }
}
