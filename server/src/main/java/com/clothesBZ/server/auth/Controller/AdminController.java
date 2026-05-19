//package com.clothesBZ.server.auth.Controller;
//
//import com.clothesBZ.server.auth.Dto.Admin;
//import com.clothesBZ.server.auth.Services.UserService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RequestParam;
//import org.springframework.web.bind.annotation.RestController;
//
//@RestController
//@RequestMapping("/api/admin")
//public class AdminController {
//
//    @Autowired
//    private UserService userService;
//
//    @PostMapping("/make-admin")
//    public ResponseEntity<?> makeAdmin(@RequestParam Admin admin) {
//        userService.makeUserAdmin(admin.getUserName());
//        return new ResponseEntity<>(HttpStatus.OK);
//    }
//}
//
