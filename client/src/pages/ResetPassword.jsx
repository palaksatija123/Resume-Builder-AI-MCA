import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Lock, LoaderCircleIcon, CheckCircle2 } from "lucide-react";
import api from "../configs/api";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match!");
    }

    setIsLoading(true);
    try {
      const { data } = await api.post(`/api/users/reset-password/${token}`, {
        password,
      });
      toast.success(data.message || "Password updated successfully!");

      // Redirect to login after a short delay
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Link expired or invalid");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="sm:w-[350px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white pb-11"
      >
        {/* Success Icon */}
        <div className="flex justify-center mt-10 text-green-500">
          <CheckCircle2 size={48} strokeWidth={1.5} />
        </div>

        {/* Title */}
        <h1 className="text-gray-900 text-3xl mt-4 font-medium">
          New Password
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Please enter a strong password to secure your account
        </p>

        {/* New Password Input */}
        <div className="flex items-center mt-8 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2 focus-within:border-green-500 transition-all">
          <Lock size={13} color="#6B7280" />
          <input
            type="password"
            placeholder="New Password"
            className="border-none outline-none ring-0 w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>

        {/* Confirm Password Input */}
        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2 focus-within:border-green-500 transition-all">
          <Lock size={13} color="#6B7280" />
          <input
            type="password"
            placeholder="Confirm Password"
            className="border-none outline-none ring-0 w-full"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="mt-8 w-full h-11 rounded-full text-white bg-green-500 hover:opacity-90 transition-opacity flex items-center justify-center font-medium"
        >
          {isLoading ? (
            <>
              <LoaderCircleIcon className="animate-spin size-4 mr-2" />
              Please Wait...
            </>
          ) : (
            "Update Password"
          )}
        </button>

        {/* Back Link */}
        <p
          onClick={() => navigate("/login")}
          className="text-green-500 text-sm mt-6 cursor-pointer hover:underline"
        >
          Back to Login
        </p>
      </form>
    </div>
  );
};

export default ResetPassword;