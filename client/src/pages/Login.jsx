import {
  Lock,
  Mail,
  User2Icon,
  LoaderCircleIcon,
  ArrowLeft,
} from "lucide-react";
import React from "react";
import api from "../configs/api";
import { useDispatch } from "react-redux";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";

const Login = () => {
  const dispatch = useDispatch();
  const query = new URLSearchParams(window.location.search);
  const [state, setState] = React.useState(query.get("state") || "login");
  const [isLoading, setIsLoading] = React.useState(false);

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (state === "forgot") {
        const { data } = await api.post(`/api/users/forgot-password`, {
          email: formData.email,
        });
        toast.success(data.message);
        setState("login");
      } else {
        const { data } = await api.post(`/api/users/${state}`, formData);
        dispatch(login(data));
        localStorage.setItem("token", data.token);
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="sm:w-[350px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white"
      >
        {/* Dynamic Title */}
        <h1 className="text-gray-900 text-3xl mt-10 font-medium">
          {state === "login"
            ? "Login"
            : state === "register"
              ? "Sign up"
              : "Forgot Password"}
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          {state === "forgot"
            ? "Enter your email to receive reset link"
            : `Please ${state === "login" ? "login" : "sign up"} to Continue`}
        </p>

        {/* Name Field: Only rendered in 'Sign up' mode */}
        {state === "register" && (
          <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <User2Icon size={16} color="#6B7280" />
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="border-none outline-none ring-0 w-full"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {/* Email Input Field */}
        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <Mail size={13} color="#6B7280" />
          <input
            type="email"
            name="email"
            placeholder="Email id"
            className="border-none outline-none ring-0 w-full"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password Input Field (hidden in forgot state) */}
        {state !== "forgot" && (
          <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <Lock size={13} color="#6B7280" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border-none outline-none ring-0 w-full"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {/* Forgot Password Link */}
        {state === "login" && (
          <div className="mt-4 text-left text-green-500">
            <button
              type="button"
              className="text-sm"
              onClick={() => setState("forgot")}
            >
              Forgot Password?
            </button>
          </div>
        )}

        {/* Primary Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 w-full h-11 rounded-full text-white bg-green-500 hover:opacity-90 transition-opacity flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <LoaderCircleIcon className="animate-spin size-4 mr-2" />
              Please Wait...
            </>
          ) : state === "login" ? (
            "Login"
          ) : state === "register" ? (
            "Sign up"
          ) : (
            "Send Reset Link"
          )}
        </button>

        {/* Footer Toggle Links */}
        <div className="mt-3 mb-11">
          {state !== "forgot" ? (
            <p
              onClick={() =>
                setState((prev) => (prev === "login" ? "register" : "login"))
              }
              className="text-gray-500 text-sm cursor-pointer"
            >
              {state === "login"
                ? "Don't have an Account?"
                : "Already have an Account?"}{" "}
              <span className="text-green-500 hover:underline">Click Here</span>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setState("login")}
              className="text-sm text-green-500 flex items-center gap-1 mx-auto"
            >
              <ArrowLeft size={14} /> Back to Login
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;