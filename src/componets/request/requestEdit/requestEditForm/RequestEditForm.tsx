import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import "./RequestEditForm.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../store/mapStore";
import { useEffect, useState } from "react";
import { closeEditForm } from "./_redux/EditFormReducer";
import { resetAction, uploadRequestEditAction } from "../_redux/requestEditAction";
import { RequestListAction } from "../../requestList/_redux/requestListAction";
import Cookies from "js-cookie";
import { NotificationManager } from "react-notifications";
import { isActionOf } from "../../../../core/redux/actions";
import {
  uploadRequestEditErrorReducer,
  uploadRequestEditSuccessReducer,
} from "../_redux/requestEditReducer";
import { UserExtraModel } from "../../../../core/models/UserExtramodel";

// Mapeos para select
const CITY_OPTIONS = [
  { id: "8f24b734-b8d1-40df-91e9-09dc97a6e1f3", label: "Medellín" },
  { id: "2f24b734-b8d1-40df-91e9-09dc97a6e1f3", label: "Bogotá" },
  { id: "3f24b734-b8d1-40df-91e9-09dc97a6e1f3", label: "Rionegro" },
  { id: "4f24b734-b8d1-40df-91e9-09dc97a6e1f3", label: "Cali" },
];
const DOC_TYPE_OPTIONS = [
  { id: "44444444-4444-4444-4444-444444444444", label: "Cédula" },
  { id: "33333333-3333-3333-3333-333333333333", label: "Tarjeta Identidad" },
  { id: "22222222-2222-2222-2222-222222222222", label: "Cédula Extranjería" },
  
];

export const RequestEditForm = () => {
  const result = useSelector((state: RootState) => state.editRequest.result);
  const dispatch = useDispatch();

  const requestData = useSelector(
    (state: RootState) => state.editFormState.requestData
  );
  useEffect(() => {
    console.log("este es eL NULO?", requestData);

    if (requestData) {
      setUser((prev) => ({ ...prev, ...(requestData as Partial<UserExtraModel>) }));
    }
  }, [requestData]);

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
  // useEffect(() => {
  //   if (isActionOf(result.action, uploadRequestEditErrorReducer)) {

  //     NotificationManager.error(result.messageUser);

  //     dispatch(resetAction());
  //   }
  // }, [result]);
  const validate = (): boolean => {
    const err: { [key: string]: string } = {};
    if (!user.idType) err.idType = "Selecciona tipo de documento";
    if (!user.idNumber || !/^[0-9]+$/.test(user.idNumber)) err.idNumber = "Número inválido";
    if (!user.firstName) err.firstName = "Primer nombre obligatorio";
    if (!user.firstSurname) err.firstSurname = "Primer apellido obligatorio";
    if (!user.homeCity) err.homeCity = "Ciudad obligatoria";
    if (!user.email || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(user.email)) err.email = "Email inválido";
    if (!user.mobileNumber || !/^[0-9]{7,}$/.test(user.mobileNumber)) err.mobileNumber = "Celular inválido";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleUploadClick = () => {
    if (!validate()) {
      NotificationManager.error("Corrige los errores para continuar", "Error", 3000);
      return;
    }
    dispatch(uploadRequestEditAction(user, requestData?.id || ""));
    dispatch(RequestListAction());
  };

  const isEditFormOpen = useSelector(
    (state: RootState) => state.editFormState.isEditFormOpen
  );

  const handleCloseClick = () => {
    dispatch(closeEditForm());
  };

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestEditSuccessReducer)) {
      dispatch(RequestListAction());
      NotificationManager.success(result.messageUser, "success", 3000);
      dispatch(closeEditForm());
    }
    if (isActionOf(result.action, uploadRequestEditErrorReducer)) {
      NotificationManager.error(result.messageUser, "error", 3000);
    }
  }, [dispatch, result]);

  return (
    <>
      <Box className={`box register-box ${isEditFormOpen ? "open" : "opent"}`}>
        <a onClick={handleCloseClick} className="close">
          +
        </a>
        <Box className="header">
          <h3>{isEditFormOpen ? "EDITAR USUARIO EXTRA" : "EDITAR"}</h3>
        </Box>
        <Box className="content modal-scroll-content">
          <Box className="columns">
            <FormControl variant="standard" fullWidth margin="normal">
              <InputLabel>Tipo de documento</InputLabel>
              <Select
                value={user.idType}
                label="Tipo de documento"
                onChange={(e) => setUser({ ...user, idType: e.target.value })}
                error={!!errors.idType}
              >
                {DOC_TYPE_OPTIONS.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.label}
                  </MenuItem>
                ))}
              </Select>
              {errors.idType && <span className="error-field">{errors.idType}</span>}
            </FormControl>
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
            <FormControl variant="standard" fullWidth margin="normal">
              <InputLabel>Ciudad de residencia</InputLabel>
              <Select
                value={user.homeCity}
                label="Ciudad de residencia"
                onChange={(e) => setUser({ ...user, homeCity: e.target.value })}
                error={!!errors.homeCity}
              >
                {CITY_OPTIONS.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.label}
                  </MenuItem>
                ))}
              </Select>
              {errors.homeCity && <span className="error-field">{errors.homeCity}</span>}
            </FormControl>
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
            <Button onClick={handleUploadClick}>GUARDAR CAMBIOS</Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
