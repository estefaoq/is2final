import { LogIn } from "./login/Login";
import "./LoginRegister.css";
import { SignIn } from "./register/Singin";

const LoginRegister = () => {
  return (
    <div className="login-container">
      {<LogIn />}
      {<SignIn />}
    </div>
  );
};

export default LoginRegister;
