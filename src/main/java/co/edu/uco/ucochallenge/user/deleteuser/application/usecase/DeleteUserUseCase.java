package co.edu.uco.ucochallenge.user.deleteuser.application.usecase;

import java.util.UUID;

public interface DeleteUserUseCase {
    void execute(UUID userId);
}
