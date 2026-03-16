import React, { useState } from "react";
import { auth, provider } from "../firebase";
import { toast } from "react-toastify";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import axios from "axios";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔹 Email Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const userCred = await signInWithEmailAndPassword(auth, email, password);

      await sendTokenToBackend(userCred.user);
      setEmail("");
      setPassword("");
      window.location.href="/"

    } catch (error) {
      handleFirebaseError(error);
    }
  };

  // 🔹 Register
  const handleRegister = async () => {

    if (!email || !password) {
      return toast.error("Please fill all fields");
    }

    try {

      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await sendTokenToBackend(userCred.user);
      setEmail("");
      setPassword("");

    } catch (error) {
      handleFirebaseError(error);
    }
  };

  // 🔹 Google Login
  const handleGoogleLogin = async () => {

    try {

      const result = await signInWithPopup(auth, provider);

      await sendTokenToBackend(result.user);
      window.location.href='/'

    } catch (error) {
      handleFirebaseError(error);
    }
  };

  // 🔹 Send Token to Backend
  const sendTokenToBackend = async (user) => {

    try {

      const token = await user.getIdToken();
      localStorage.setItem("token", token)
      const res = await axios.post("http://localhost:8000/api/auth", {
        token,
      });

      toast.success(res.data.message);

    } catch (error) {

      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Server Error");
      }

    }
  };

  // 🔹 Firebase Error Handler
  const handleFirebaseError = (error) => {

    switch (error.code) {

      case "auth/user-not-found":
        toast.error("User not found");
        break;

      case "auth/wrong-password":
        toast.error("Wrong password");
        break;

      case "auth/email-already-in-use":
        toast.error("Email already registered");
        break;

      case "auth/invalid-email":
        toast.error("Invalid email");
        break;

      case "auth/weak-password":
        toast.error("Password should be at least 6 characters");
        break;

      case "auth/invalid-credential":
        toast.error("Invalid email or password or User Not Found");
        break;

      default:
        toast.error(error.message);

    }
  };

  return (
    <div className="text-white flex items-center justify-center h-screen">

      <form
        onSubmit={handleLogin}
        className="flex flex-col items-center"
      >

        <div className="flex flex-col w-[260px]">

          <input
            className="m-1 py-2 text-center text-black "
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="m-1 py-2 text-center text-black "
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

        </div>

        <div className="flex mt-2">

          <button
            type="submit"
            className="border border-white m-1 px-3 py-1 hover:shadow-[0_0_10px_#3b82f6] hover:text-[#3b82f6]"
          >
            Login
          </button>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="border border-white m-1 px-3 py-1 hover:shadow-[0_0_10px_#3b82f6] hover:text-[#3b82f6]"
          >
            Google
          </button>

        </div>

        <button
          type="button"
          onClick={handleRegister}
          className="text-[#3b82f6] mt-2"
        >
          Register ?
        </button>

      </form>

    </div>
  );
};

export default Login;