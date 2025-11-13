package co.edu.uco.ucochallenge.user.registeruser.application.interactor.usecase.impl;

import java.time.Duration;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import co.edu.uco.ucochallenge.application.Void;
import co.edu.uco.ucochallenge.application.service.RedisParameterService;
import co.edu.uco.ucochallenge.secondary.adapters.repository.entity.CityEntity;
import co.edu.uco.ucochallenge.secondary.adapters.repository.entity.IdTypeEntity;
import co.edu.uco.ucochallenge.secondary.adapters.repository.entity.UserEntity;


import co.edu.uco.ucochallenge.secondary.ports.repository.CityRepository;
import co.edu.uco.ucochallenge.secondary.ports.repository.UserRepository;
import co.edu.uco.ucochallenge.user.registeruser.application.interactor.usecase.RegisterUserUseCase;
import co.edu.uco.ucochallenge.user.registeruser.application.service.NotificationService;
import co.edu.uco.ucochallenge.user.registeruser.application.service.VerificationTokenService;
import co.edu.uco.ucochallenge.user.registeruser.application.usecase.domain.RegisterUserDomain;


import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.UUID;

@Service
public class RegisterUserUseCaseImpl implements RegisterUserUseCase {

    private static final Logger log = LoggerFactory.getLogger(RegisterUserUseCaseImpl.class);

    private final UserRepository repository;
    private final CityRepository cityRepository;
    private final RedisParameterService redisParameterService;
    private final NotificationService notificationService;
    private final VerificationTokenService tokenService;

    public RegisterUserUseCaseImpl(
            UserRepository repository,
            CityRepository cityRepository,
            RedisParameterService redisParameterService,
            NotificationService notificationService,
            VerificationTokenService tokenService
    ) {
        this.repository = repository;
        this.cityRepository = cityRepository;
        this.redisParameterService = redisParameterService;
        this.notificationService = notificationService;
        this.tokenService = tokenService;
    }

    @Override
    public Void execute(final RegisterUserDomain domain) {

        // 1️⃣ Crear ID de usuario
        final UUID nuevoUsuarioId = UUID.randomUUID();

        // 2️⃣ Validar tipo de identificación
        var idTypeEntity = new IdTypeEntity.Builder().id(domain.getIdType()).build();

        // 3️⃣ Validaciones de duplicados
        if (repository.findByIdTypeAndIdNumber(idTypeEntity, domain.getIdNumber()).isPresent()) {
            throw new IllegalArgumentException("Ya existe un usuario con ese tipo y número de identificación");
        }

        if (repository.findByEmail(domain.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Ya existe un usuario con ese correo electrónico");
        }

        if (domain.getMobileNumber() != null && !domain.getMobileNumber().isBlank()) {
            if (repository.findByMobileNumber(domain.getMobileNumber()).isPresent()) {
                throw new IllegalArgumentException("El número de celular ya está en uso");
            }
        }

        // 4️⃣ Cargar ciudad
        CityEntity homeCity = cityRepository.findById(domain.getHomeCity())
                .orElseThrow(() -> new IllegalArgumentException("La ciudad especificada no existe"));

        // 5️⃣ Crear usuario
        var userEntity = new UserEntity.Builder()
                .id(nuevoUsuarioId)
                .idType(idTypeEntity)
                .idNumber(domain.getIdNumber())
                .firstName(domain.getFirstName())
                .secondName(domain.getSecondNamer()) // corregido
                .firstSurname(domain.getFirstSurname())
                .secondSurname(domain.getSecondSurname())
                .homeCity(homeCity)
                .email(domain.getEmail())
                .mobileNumber(domain.getMobileNumber())
                .build();

        UserEntity savedUser = repository.save(userEntity);

        // 6️⃣ Enviar SMS de verificación
        enviarVerificacionSms(savedUser);

        return Void.returnVoid();
    }

    private void enviarVerificacionSms(UserEntity user) {
        try {
            // Generar token de verificación
            String timeoutStr = redisParameterService.getParameter("app.sms_verification_timeout");
            int timeout = timeoutStr != null ? Integer.parseInt(timeoutStr) : 10;
            var smsToken = tokenService.generateSmsToken(user.getId(), Duration.ofMinutes(timeout));

            // Construir mensaje SMS
            String mensaje = String.format(
                    "Hola %s 👋, tu código de verificación UcoChallenge es: %s. " +
                    "Válido por %d minutos.",
                    user.getFirstName(), smsToken, timeout
            );

            // Enviar SMS (usa Twilio a través de NotificationService)
            notificationService.sendSms(user.getMobileNumber(), mensaje);

            log.info("✅ SMS de verificación enviado correctamente a {}", user.getMobileNumber());

        } catch (Exception e) {
            log.error("💥 Error enviando SMS de verificación a {}: {}", user.getMobileNumber(), e.getMessage(), e);
        }
    }
}
