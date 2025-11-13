import "../Request.css";
import { UserExtraModel } from "../../../core/models/UserExtramodel";

interface RequestDataProps {
  request: UserExtraModel;
}

// Mapeos para ciudad y tipo de documento
const cityLabels: Record<string, string> = {
  "8f24b734-b8d1-40df-91e9-09dc97a6e1f3": "Medellín",
  "2f24b734-b8d1-40df-91e9-09dc97a6e1f3": "Bogotá",
  "3f24b734-b8d1-40df-91e9-09dc97a6e1f3": "Rionegro",
  "4f24b734-b8d1-40df-91e9-09dc97a6e1f3": "Cali",
};

const docTypeLabels: Record<string, string> = {
  "44444444-4444-4444-4444-444444444444": "Cédula",
  "33333333-3333-3333-3333-333333333333": "Tarjeta Identidad",
  "22222222-2222-2222-2222-222222222222": "Cédula Extranjería",
  "11111111-1111-1111-1111-111111111111": "Pasaporte",
};

export const RequestList = ({ request }: RequestDataProps) => {
  return (
    <>
      {request ? (
        <div key={request.idNumber} className="user-card">
          <h3>
            {request.firstName} {request.secondName} {request.firstSurname} {request.secondSurname}
          </h3>
          <p>
            <strong>Tipo de documento:</strong>{" "}
            {docTypeLabels[request.idType] || request.idType}
            <br />
            <strong>Número de documento:</strong> {request.idNumber}
            <br />
            <strong>Ciudad:</strong>{" "}
            {cityLabels[request.homeCity] || request.homeCity}
            <br />
            <strong>Correo:</strong> {request.email}
            <br />
            <strong>Celular:</strong> {request.mobileNumber}
          </p>
        </div>
      ) : (
        <h1>No hay datos de usuario.</h1>
      )}
    </>
  );
};
