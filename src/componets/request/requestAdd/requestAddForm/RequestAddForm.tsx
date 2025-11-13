import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import "./RequestAddForm.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../store/mapStore";
import { closeNewRequest } from "./_redux/addFormReducer";
import { useEffect, useState } from "react";
import { resetAction, uploadRequestAction } from "../_redux/requestAddAction";
import { RequestListAction } from "../../requestList/_redux/requestListAction";
import { isActionOf } from "../../../../core/redux/actions";
import {
  uploadRequestErrorReducer,
  uploadRequestSuccessReducer,
} from "../_redux/requestAddReducer";
import { NotificationManager } from "react-notifications";
import { UserExtraModel } from "../../../../core/models/UserExtramodel";

export const RequestAddForm = () => {
  const result = useSelector((state: RootState) => state.requestNew.result);
  const dispatch = useDispatch();

  const [user, setUser] = useState<UserExtraModel>({
    idType: "",
    idNumber: "",
    firstName: "",
    secondName: "",
    firstSurname: "",
    secondSurname: "",
    homeCity: "",
    email: "",
    mobileNumber: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    const err: { [key: string]: string } = {};
    if (!user.idType) err.idType = "Selecciona tipo de documento";
    if (!user.idNumber || !/^[0-9]+$/.test(user.idNumber))
      err.idNumber = "Número inválido";
    if (!user.firstName) err.firstName = "Primer nombre obligatorio";
    if (!user.firstSurname) err.firstSurname = "Primer apellido obligatorio";
    if (!user.homeCity) err.homeCity = "Ciudad obligatoria";
    if (!user.email || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(user.email))
      err.email = "Correo electrónico inválido";
    if (!user.mobileNumber || !/^[0-9]{7,}$/.test(user.mobileNumber))
      err.mobileNumber = "Celular inválido";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ✅ Agregamos log para ver qué datos exactos se envían
  const handleUploadClick = () => {
    if (!validate()) {
      NotificationManager.error("Corrige los errores para continuar", "Error", 3000);
      console.warn("⚠️ Validación falló. Errores:", errors);
      return;
    }

    console.log("📤 Datos que se envían al backend:", user);
    dispatch(uploadRequestAction(user));
  };

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestErrorReducer)) {
      NotificationManager.error(result.messageUser);
      console.error("❌ Error al subir usuario:", result);
      dispatch(resetAction());
    }
  }, [result]);

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestSuccessReducer)) {
      dispatch(RequestListAction());
      NotificationManager.success(result.messageUser, "success", 3000);
      dispatch(closeNewRequest());
      console.log("✅ Usuario creado con éxito. Datos:", user);
      setUser({
        idType: "",
        idNumber: "",
        firstName: "",
        secondName: "",
        firstSurname: "",
        secondSurname: "",
        homeCity: "",
        email: "",
        mobileNumber: "",
      });
      setErrors({});
    }
  }, [dispatch, result]);

  const isNewRequestOpen = useSelector(
    (state: RootState) => state.addformstate.isNewRequestOpen
  );

  const handleCloseClick = () => {
    dispatch(closeNewRequest());
  };

  return (
    <Box className={`box register-box ${isNewRequestOpen ? "open" : "opent"}`}>
      <a onClick={handleCloseClick} className="close">+</a>

      <Box className="header">
        <h3>{isNewRequestOpen ? "NUEVO USUARIO EXTRA" : "NUEVO"}</h3>
      </Box>

      <Box className="content modal-scroll-content">
        <Box className="columns">
          {/* Tipo de documento */}
          <FormControl variant="standard" fullWidth margin="normal">
            <InputLabel>Tipo de documento</InputLabel>
            <Select
              id="idType"
              value={user.idType}
              onChange={(event) => {
                console.log("🆔 Tipo de documento seleccionado:", event.target.value);
                setUser({ ...user, idType: event.target.value });
              }}
              error={!!errors.idType}
            >
              <MenuItem value="44444444-4444-4444-4444-444444444444">
                Cédula de ciudadanía
              </MenuItem>
              <MenuItem value="44444444-4444-4444-4444-444444444445">
                Cédula de extranjería
              </MenuItem>
              <MenuItem value="33333333-3333-3333-3333-333333333333">
                Tarjeta de identidad
              </MenuItem>

            </Select>
            {errors.idType && <span className="error-field">{errors.idType}</span>}
          </FormControl>

          {/* Número de documento */}
          <TextField
            label="Número de documento"
            value={user.idNumber}
            onChange={(e) => setUser({ ...user, idNumber: e.target.value })}
            error={!!errors.idNumber}
            helperText={errors.idNumber}
            variant="standard"
            fullWidth
            margin="normal"
          />

          {/* Nombres y apellidos */}
          <TextField
            label="Primer Nombre"
            value={user.firstName}
            onChange={(e) => setUser({ ...user, firstName: e.target.value })}
            error={!!errors.firstName}
            helperText={errors.firstName}
            variant="standard"
            fullWidth
            margin="normal"
          />
          <TextField
            label="Segundo Nombre"
            value={user.secondName}
            onChange={(e) => setUser({ ...user, secondName: e.target.value })}
            variant="standard"
            fullWidth
            margin="normal"
          />
          <TextField
            label="Primer Apellido"
            value={user.firstSurname}
            onChange={(e) => setUser({ ...user, firstSurname: e.target.value })}
            error={!!errors.firstSurname}
            helperText={errors.firstSurname}
            variant="standard"
            fullWidth
            margin="normal"
          />
          <TextField
            label="Segundo Apellido"
            value={user.secondSurname}
            onChange={(e) => setUser({ ...user, secondSurname: e.target.value })}
            variant="standard"
            fullWidth
            margin="normal"
          />

          {/* Ciudad de residencia */}
          <FormControl variant="standard" fullWidth margin="normal">
            <InputLabel>Ciudad de residencia</InputLabel>
            <Select
              id="homeCity"
              value={user.homeCity}
              onChange={(event) =>
                setUser({ ...user, homeCity: event.target.value })
              }
              error={!!errors.homeCity}
            >
              <MenuItem value="8f24b734-b8d1-40df-91e9-09dc97a6e1f3">Medellín</MenuItem>
              <MenuItem value="2f24b734-b8d1-40df-91e9-09dc97a6e1f3">Bogotá</MenuItem>
              <MenuItem value="3f24b734-b8d1-40df-91e9-09dc97a6e1f3">Rionegro</MenuItem>
              <MenuItem value="4f24b734-b8d1-40df-91e9-09dc97a6e1f3">Cali</MenuItem>
            </Select>
            {errors.homeCity && (
              <span className="error-field">{errors.homeCity}</span>
            )}
          </FormControl>

          {/* Correo y celular */}
          <TextField
            label="Correo electrónico"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            error={!!errors.email}
            helperText={errors.email}
            variant="standard"
            fullWidth
            margin="normal"
          />
          <TextField
            label="Celular"
            value={user.mobileNumber}
            onChange={(e) => setUser({ ...user, mobileNumber: e.target.value })}
            error={!!errors.mobileNumber}
            helperText={errors.mobileNumber}
            variant="standard"
            fullWidth
            margin="normal"
          />
        </Box>

        <Box className="input-box">
          <Button onClick={handleUploadClick}>GUARDAR USUARIO</Button>
        </Box>
      </Box>
    </Box>
  );
};
