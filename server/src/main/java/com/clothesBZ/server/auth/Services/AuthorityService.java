package com.clothesBZ.server.auth.Services;

import com.clothesBZ.server.auth.Entities.Authority;
import com.clothesBZ.server.auth.Repo.AuthorityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuthorityService {

    @Autowired
    private AuthorityRepo authorityRepo;

    public List<Authority> getUserAuthority(){

        Authority authorities = authorityRepo.findByRoleCode("USER");

        if(authorities == null){
            authorities = createAuthority("USER", "Default user role");
        }

        return List.of(authorities);
    }

//    public Authority getAdminAuthority() {
//
//        Authority authorities = authorityRepo.findByRoleCode("ADMIN");
//
//        if (authorities == null) {
//            authorities = createAuthority("ADMIN", "Admin role");
//        }
//
//        return authorities;
//    }
//    public List<Authority> getUserAuthority(){
//        List<Authority> authorities = new ArrayList<>();
//        Authority authority= authorityRepo.findByRoleCode("USER");
//        authorities.add(authority);
//        return  authorities;
//    }

    public Authority createAuthority(String role, String description){

        Authority existing = authorityRepo.findByRoleCode(role);

        if (existing != null) {
            return existing;
        }

        Authority authority = Authority.builder()
                .roleCode(role).roleDescription(description)
                .build();
        return authorityRepo.save(authority);
    }

}
