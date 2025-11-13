package co.edu.uco.ucochallenge.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import com.twilio.Twilio;
import com.twilio.rest.verify.v2.service.Verification;
import com.twilio.rest.verify.v2.service.VerificationCheck;

@Service
public class EmailVerificationService {

    @Value("${twilio.account-sid}")
    private String accountSid;

    @Value("${twilio.auth-token}")
    private String authToken;

    @Value("${twilio.verify-service-sid}")
    private String verifyServiceSid;

    // 📤 Enviar código al correo
    public String sendVerificationEmail(String email) {
        Twilio.init(accountSid, authToken);

        Verification verification = Verification.creator(
                verifyServiceSid,
                email,
                "email" // Canal de envío
        ).create();

        return verification.getStatus(); // normalmente "pending"
    }

    // 📥 Verificar código ingresado
    public String verifyCode(String email, String code) {
        Twilio.init(accountSid, authToken);

        VerificationCheck check = VerificationCheck.creator(
                verifyServiceSid
        ).setTo(email)
         .setCode(code)
         .create();

        return check.getStatus(); // "approved" si es correcto
    }
}
