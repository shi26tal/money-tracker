import { useState } from "react";
import { signup } from "../services/authService";
import { Eye, EyeOff } from "lucide-react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

const SignupForm = () => {
  // Stores all four input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  //   Tracks whether Firebase is processing signup
  const [loading, setLoading] = useState(false);
  //   Displays validation or Firebase errors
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

    if (formData.password !== formData.confirmPassword) {
      setError("Password do not match");
      return;
    }
    try {
      setLoading(true);

      await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setError("Something went wrong. PLease try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-text-primary">
          Create your account
        </h1>

        <p className="text-sm text-text-secondary mt-1">
          Start managing your money.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-primary">
            Full name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Alex Morgan"
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-primary">
            Email address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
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

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-primary">
            Confirm password
          </label>

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>
        {error && <p className="text-sm text-error">{error}</p>}

        <Button
          label={loading ? "Creating account..." : "Create Account"}
          variant="primary"
          type="submit"
          className="w-full"
          disabled={loading}
        />
      </form>
    </>
  );
};

export default SignupForm;
