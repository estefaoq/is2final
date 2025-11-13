import { useDispatch, useSelector } from "react-redux";
import "../LoginRegister.css";
import { UserModel } from "../../../core/models/UserModel";
import { useEffect, useState } from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  CircularProgress,
} from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import { NotificationManager } from "react-notifications";
import { useAuth } from "../../../core/hooks/useAuth";
import { RootState } from "../../../store/mapStore";
import { closeRegister, openRegister } from "../_redux/loginRegisterReducer";

export const SignIn = () => {
  const minDate = dayjs().year(2014);
  const dispatch = useDispatch();
  const { register, error, loading } = useAuth();

  const [emptyInput, setEmptyInput] = useState({
    name: false,
    lastName: false,
    email: false,
    username: false,
    password: false,
    documentType: false,
    documentNumber: false,
    phoneNumber: false,
    birthDate: false,
    role: false,
  });

  const [user, setUser] = useState<UserModel>({
    name: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    documentType: "",
    documentNumber: "",
    phoneNumber: "",
    birthDate: new Date(),
    role: "USER",
  });

  const isRegisterOpen = useSelector(
    (state: RootState) => state.tooggleRegister.isRegisterOpen
  );

  const handleCloseClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    dispatch(closeRegister());
  };

  const handleOpenClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    dispatch(openRegister());
  };

  const handleRegisterClick = async () => {
    // Validar campos vacíos
    const newValidationState: Record<keyof UserModel, boolean> = {
      ...emptyInput,
    };

    let hasEmptyFields = false;

    for (const key of Object.keys(user) as Array<keyof UserModel>) {
      if (key === "birthDate") {
        newValidationState[key] = isNaN(user.birthDate.getTime());
        if (newValidationState[key]) hasEmptyFields = true;
      } else {
        const isEmpty =
          user[key as keyof Omit<UserModel, "birthDate">]
            .toString()
            .trim() === "";
        newValidationState[key] = isEmpty;
        if (isEmpty) hasEmptyFields = true;
      }
    }

    if (hasEmptyFields) {
      setEmptyInput(newValidationState);
      NotificationManager.error("Por favor completa todos los campos", "Error", 3000);
      return;
    }

    try {
      await register(user);
      NotificationManager.success("Registro exitoso", "Éxito", 3000);
      dispatch(closeRegister());

      // Limpiar formulario
      setUser({
        name: "",
        lastName: "",
        email: "",
        username: "",
        password: "",
        documentType: "",
        documentNumber: "",
        phoneNumber: "",
        birthDate: new Date(),
        role: "USER",
      });

      setEmptyInput({
        birthDate: false,
        documentNumber: false,
        documentType: false,
        email: false,
        lastName: false,
        name: false,
        password: false,
        phoneNumber: false,
        role: false,
        username: false,
      });
    } catch (err) {
      // El error ya se muestra en el useEffect
    }
  };

  // Mostrar errores
  useEffect(() => {
    if (error) {
      NotificationManager.error(error, "Error", 3000);
    }
  }, [error]);

  return (
    <>
      <Box
        className={`login-box register-box ${isRegisterOpen ? "open" : ""}`}
        onClick={handleOpenClick}
      >
        <a onClick={handleCloseClick} className="close">
          +
        </a>
        <Box className="header">
          <h3>REGISTER</h3>
        </Box>
        <Box className="content">
          <Box className="columns">
            <Box className="input-box">
              <TextField
                error={emptyInput.name}
                label="Name"
                variant="standard"
                className="textfield-container"
                type="text"
                placeholder=" "
                value={user.name}
                disabled={loading}
                onChange={(event) =>
                  setUser({
                    ...user,
                    name: event.target.value,
                  })
                }
              />
            </Box>
            <Box className="input-box">
              <TextField
                error={emptyInput.lastName}
                label="Lastname"
                variant="standard"
                className="textfield-container"
                type="text"
                value={user.lastName}
                placeholder=" "
                disabled={loading}
                onChange={(event) =>
                  setUser({
                    ...user,
                    lastName: event.target.value,
                  })
                }
              />
            </Box>
            <Box className="input-box">
              <TextField
                error={emptyInput.email}
                label="Email"
                variant="standard"
                className="textfield-container"
                type="email"
                value={user.email}
                placeholder=" "
                disabled={loading}
                onChange={(event) =>
                  setUser({
                    ...user,
                    email: event.target.value,
                  })
                }
              />
            </Box>
            <Box className="input-box">
              <TextField
                error={emptyInput.username}
                label="Username"
                variant="standard"
                className="textfield-container"
                type="text"
                value={user.username}
                placeholder=" "
                disabled={loading}
                onChange={(event) =>
                  setUser({
                    ...user,
                    username: event.target.value,
                  })
                }
              />
            </Box>
            <Box className="input-box">
              <FormControl
                error={emptyInput.documentType}
                variant="standard"
                disabled={loading}
                sx={{
                  minWidth: 130,
                  "& .MuiInputLabel-root": { color: "#ccc" },
                  "& .MuiInputBase-root:before": { borderBottomColor: "#ccc" },
                  "& .MuiInputBase-root:hover:not(.Mui-disabled):before": {
                    borderBottomColor: "#ccc",
                  },
                  "& .MuiSelect-root": { color: "#ccc " },
                  "& .css-j218zi-MuiInputBase-root-MuiInput-root-MuiSelect-root::after":
                    { borderBottom: "2px solid #fff" },
                  "& label+.css-j218zi-MuiInputBase-root-MuiInput-root-MuiSelect-root":
                    { marginTop: "16px", color: "white" },
                  "& .MuiSelect-icon": { display: "none" },
                }}
              >
                <InputLabel sx={{ fontSize: "0.9em" }}>
                  Document Type
                </InputLabel>
                <Select
                  value={user.documentType}
                  label="Document Type"
                  onChange={(event) =>
                    setUser({
                      ...user,
                      documentType: event.target.value,
                    })
                  }
                >
                  <MenuItem value={"CC"}>CC</MenuItem>
                  <MenuItem value={"CE"}>CE</MenuItem>
                  <MenuItem value={"TI"}>TI</MenuItem>
                  <MenuItem value={"PE"}>PE</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box className="input-box">
              <TextField
                error={emptyInput.documentNumber}
                label="Document"
                variant="standard"
                className="textfield-container"
                type="text"
                placeholder=" "
                value={user.documentNumber}
                disabled={loading}
                onChange={(event) =>
                  setUser({
                    ...user,
                    documentNumber: event.target.value,
                  })
                }
              />
            </Box>
            <Box className="input-box">
              <TextField
                error={emptyInput.phoneNumber}
                label="Number"
                variant="standard"
                className="textfield-container"
                type="text"
                placeholder=" "
                value={user.phoneNumber}
                disabled={loading}
                onChange={(event) =>
                  setUser({
                    ...user,
                    phoneNumber: event.target.value,
                  })
                }
              />
            </Box>
            <Box className="input-box">
              <TextField
                error={emptyInput.password}
                label="Password"
                variant="standard"
                className="textfield-container"
                id="password"
                type="password"
                placeholder=" "
                disabled={loading}
                onChange={(event) =>
                  setUser({
                    ...user,
                    password: event.target.value,
                  })
                }
              />
            </Box>
          </Box>
          <Box>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  width: "100%",
                }}
                components={["DatePicker"]}
              >
                <DatePicker
                  label="Fecha de nacimiento"
                  maxDate={minDate}
                  disabled={loading}
                  onChange={(newValue: Dayjs | null) => {
                    if (newValue) {
                      setUser({
                        ...user,
                        birthDate: newValue.toDate(),
                      });
                    }
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 0,
                      width: "100%",
                      font: "verdana, sans-serif",
                      "& fieldset": {
                        borderColor: "transparent",
                        borderBottom: "1px solid #ccc",
                      },
                      "&:hover fieldset": {
                        borderColor: "transparent",
                        borderBottom: "1px solid #ccc",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "transparent",
                      },
                      "& .MuiInputBase-input": {
                        color: "#ffff",
                        backgroundColor: "transparent",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "#ccc",
                    },
                    "& .MuiIconButton-root": {
                      color: "#ccc",
                    },
                  }}
                />
              </DemoContainer>
            </LocalizationProvider>
          </Box>

          <Box className="input-box">
            <Button
              onClick={handleRegisterClick}
              size="small"
              className="buttne"
              type="button"
              disabled={loading}
            >
              {loading ? <CircularProgress size={20} /> : "SIGN UP"}
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
