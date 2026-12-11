import { useState } from "react";
import { login } from "../services/authService";
import { Eye, EyeOff } from "lucide-react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    try {
      setLoading(true);
      await login({
        email: formData.email,
        password: formData.password,
      });
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-text-primary">
          Welcome back
        </h1>

        <p className="text-sm text-text-secondary mt-1">
          Sign in to manage your monthly budget and saving pots.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-primary">
            Email address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="alex@example.com"
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-primary">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              className="w-full border border-border rounded-lg px-3 py-2.5 pr-10 text-sm outline-none focus:border-primary"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {/* <div className="flex justify-end">
          <button type="button" className="text-xs text-primary font-medium hover:underline">
            Forgot password?
          </button>
        </div> */}

        {error && <p className="text-sm text-error">{error}</p>}

        <Button
          type="submit"
          variant="primary"
          label={loading ? "Logging in..." : "Log in"}
          className="w-full"
          disabled={loading}
        />
      </form>
    </>
  );
};

export default LoginForm;
