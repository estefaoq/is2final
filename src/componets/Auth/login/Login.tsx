import "../LoginRegister.css";
import { Box, TextField, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NotificationManager } from "react-notifications";
import { useAuth } from "../../../core/hooks/useAuth";

export const LogIn = () => {
  const { login, error, loading, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/request");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (error) {
      NotificationManager.error(error, "Error", 3000);
    }
  }, [error]);

  const handleLoginClick = async () => {
    try {
      await login(email, password);
      NotificationManager.success("Bienvenido", "Éxito", 3000);
    } catch (e) {
      // El error lo maneja el context
    }
  };

  return (
    <Box className="login-box">
      <Box className="header">
        <h3>LOGIN</h3>
      </Box>
      <Box className="content">
        <Box className="input-box">
          <TextField
            label="Email"
            variant="standard"
            className="textfield-container"
            type="email"
            placeholder=" "
            value={email}
            disabled={loading}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Box>
        <Box className="input-box">
          <TextField
            label="Password"
            variant="standard"
            className="textfield-container"
            type="password"
            placeholder=" "
            value={password}
            disabled={loading}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Box>
        <Box className="input-box">
          <button
            onClick={handleLoginClick}
            className="buttone"
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : "SIGN IN"}
          </button>
          <Box>
            <a>Forgot your password?</a>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
