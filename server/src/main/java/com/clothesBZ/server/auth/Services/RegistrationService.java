package com.clothesBZ.server.auth.Services;

import com.clothesBZ.server.auth.Dto.RegistrationRequest;
import com.clothesBZ.server.auth.Dto.RegistrationResponse;
import com.clothesBZ.server.auth.Entities.Authority;
import com.clothesBZ.server.auth.Entities.User;
import com.clothesBZ.server.auth.Repo.UserDetailsRepo;
import com.clothesBZ.server.auth.helper.VerificationCodeGenerator;
import lombok.Builder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ServerErrorException;

import java.util.ArrayList;
import java.util.List;

@Service
@Builder
public class RegistrationService {


    @Autowired
    private UserDetailsRepo userDetailsRepo;

    @Autowired
    private AuthorityService authorityService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    public RegistrationResponse createUser(RegistrationRequest request) {

        User existing = userDetailsRepo.findByEmail(request.getEmail());

        if(null != existing){
            return RegistrationResponse.builder()
                    .code(400)
                    .message("Email already exist!")
                    .build();
        }
        try {
            User user = new User();
            user.setFirstName(request.getFirstName());
            user.setLastName(request.getLastName());
            user.setEmail(request.getEmail());
            user.setEnabled(false);
            user.setPassword(passwordEncoder.encode(request.getPassword()));
            user.setProvider("manual");
            user.setPhoneNumber(request.getPhoneNumber());

            String code = VerificationCodeGenerator.generateCode();
            user.setVerificationCode(code);
            // authority
            user.setAuthorities(authorityService.getUserAuthority());
            System.out.println("Authority: " + authorityService.getUserAuthority());
            userDetailsRepo.save(user);

            // call method to send mail
             emailService.sendMail(user);

            return RegistrationResponse.builder()
                    .code(200)
                    .message("User Created")
                    .build();
            
        } catch (Exception e) {
            System.out.println(e.getMessage());
            throw new ServerErrorException(e.getMessage(), e.getCause());
        }
    }



    public void verifyUser(String userName) {

        User user = userDetailsRepo.findByEmail(userName);
        user.setEnabled(true);
        userDetailsRepo.save(user);
    }



}
