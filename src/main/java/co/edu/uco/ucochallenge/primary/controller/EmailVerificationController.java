package co.edu.uco.ucochallenge.primary.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import co.edu.uco.ucochallenge.service.EmailVerificationService;

@RestController
@RequestMapping("/api/email")
@CrossOrigin("*")
public class EmailVerificationController {

    @Autowired
    private EmailVerificationService emailService;

    @PostMapping("/send")
    public String send(@RequestParam String email) {
        return emailService.sendVerificationEmail(email);
    }

    @PostMapping("/verify")
    public String verify(@RequestParam String email, @RequestParam String code) {
        return emailService.verifyCode(email, code);
    }
}

