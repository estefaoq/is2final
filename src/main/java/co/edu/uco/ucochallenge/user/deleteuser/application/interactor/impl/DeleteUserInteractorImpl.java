package co.edu.uco.ucochallenge.user.deleteuser.application.interactor.impl;

import co.edu.uco.ucochallenge.user.deleteuser.application.interactor.DeleteUserInteractor;
import co.edu.uco.ucochallenge.user.deleteuser.application.usecase.DeleteUserUseCase;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class DeleteUserInteractorImpl implements DeleteUserInteractor {

    private final DeleteUserUseCase deleteUserUseCase;

    public DeleteUserInteractorImpl(DeleteUserUseCase deleteUserUseCase) {
        this.deleteUserUseCase = deleteUserUseCase;
    }

    @Override
    public void execute(UUID userId) {
        deleteUserUseCase.execute(userId);
    }
}
