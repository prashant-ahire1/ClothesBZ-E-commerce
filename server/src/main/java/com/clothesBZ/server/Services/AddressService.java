package com.clothesBZ.server.Services;

import com.clothesBZ.server.Dto.AddressRequest;
import com.clothesBZ.server.Entities.Address;
import com.clothesBZ.server.Repo.AddressRepo;
import com.clothesBZ.server.auth.Entities.User;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

import java.security.Principal;
import java.util.UUID;

@Service
public class AddressService {

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private AddressRepo addressRepo;

    public Address createAddress(AddressRequest addressRequest, Principal principal){
        User user= (User) userDetailsService.loadUserByUsername(principal.getName());
        Address address = Address.builder()
                .name(addressRequest.getName())
                .street(addressRequest.getStreet())
                .city(addressRequest.getCity())
                .state(addressRequest.getState())
                .zipCode(addressRequest.getZipCode())
                .phoneNumber(addressRequest.getPhoneNumber())
                .user(user)
                .build();
        return addressRepo.save(address);
    }

    public void deleteAddress(UUID id) {
        addressRepo.deleteById(id);
    }
}
