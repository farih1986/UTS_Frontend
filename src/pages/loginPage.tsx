import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import FormInput from "../components/ui/FormInput";
import LabelInput from "../components/ui/LabelInput";
import { useAuthStore } from "../store/authStore";

const LoginPage = () => {
  const navigate = useNavigate();

  const { login, isLogin } =
    useAuthStore();

  const [nim, setNim] = useState("");
  const [password, setPassword] =
    useState("");

  const handleLogin = () => {
    login(nim, password);
  };

  useEffect(() => {

  if (isLogin) {

    navigate("/dashboard");
  }

}, [isLogin]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center">
          Login Dashboard
        </h1>

        <div>
          <LabelInput>NIM</LabelInput>

          <FormInput
            value={nim}
            onChange={(e) =>
              setNim(e.target.value)
            }
          />
        </div>

        <div>
          <LabelInput>Password</LabelInput>

          <FormInput
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />
        </div>

        <Button onClick={handleLogin}>
          Login
        </Button>
      </div>
    </div>
  );
};

export default LoginPage;