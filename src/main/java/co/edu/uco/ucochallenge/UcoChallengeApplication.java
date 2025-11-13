package co.edu.uco.ucochallenge;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class UcoChallengeApplication {

	public static void main(String[] args) {


		SpringApplication app = new SpringApplication(UcoChallengeApplication.class);
		app.setAdditionalProfiles("debug"); 
		app.run(args);

	
		System.out.println("🚀 Aplicación iniciada en modo DEBUG para diagnóstico...");
	}
}
