package com.clothesBZ.server.auth.Services;

import com.clothesBZ.server.auth.Entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    @Value("${spring.mail.username}")
    private String sender;

    public String sendMail(User user){
        String subject = "Verify Your Mail";
        String senderName = "ClothesBz";
        String mailContent = "Hello " + user.getUsername() + ",\n";
        mailContent += "Your Mail Verification Code is " + user.getVerificationCode() + "\n";
        mailContent += "Please enter this code to verify your email";
        mailContent += "\n";
        mailContent += senderName;

        try{
            SimpleMailMessage mailMessage = new SimpleMailMessage();
            mailMessage.setFrom(sender);
            mailMessage.setTo(user.getEmail());
            mailMessage.setText(mailContent);
            mailMessage.setSubject(subject);
            javaMailSender.send(mailMessage);

        } catch (Exception e) {
            return  "Error while Sending Mail";
        }
        return "Email sent";

    }

}
