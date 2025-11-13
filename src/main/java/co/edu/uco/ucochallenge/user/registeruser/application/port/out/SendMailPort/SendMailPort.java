package co.edu.uco.ucochallenge.user.registeruser.application.port.out.SendMailPort;


public interface SendMailPort {
    boolean enviarCorreo(String destinatario, String asunto, String mensaje);
}
