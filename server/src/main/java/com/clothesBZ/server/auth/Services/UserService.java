//package com.clothesBZ.server.auth.Services;
//
//import com.clothesBZ.server.auth.Dto.Admin;
//import com.clothesBZ.server.auth.Entities.Authority;
//import com.clothesBZ.server.auth.Entities.User;
//import com.clothesBZ.server.auth.Repo.UserDetailsRepo;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import java.util.ArrayList;
//import java.util.List;
//
//@Service
//public class UserService {
//
//    @Autowired
//    private UserDetailsRepo userDetailsRepo;
//
//    @Autowired
//    private AuthorityService authorityService;
//
//    public void makeUserAdmin(String userName) {
//
//        User user = userDetailsRepo.findByEmail(userName);
//
//        if (user == null) {
//            throw new RuntimeException("User not found");
//        }
//
//        Authority authority = authorityService.getAdminAuthority();
//
//        List<Authority> roles = user.getAuthorities()
//                .stream()
//                .map(auth -> (Authority) auth)
//                .toList();
//
//        roles.add(authority);
//
//        user.setAuthorities(roles);
//
//        userDetailsRepo.save(user);
//    }
//
//
//}
