
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import Button from "./Button"
import { useNavigate } from "react-router-dom"

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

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
      <form className="flex flex-col gap-4">

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-primary">
            Full name
          </label>

          <input
            type="text"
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
            placeholder="Confirm your password"
            className="w-full border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        <Button label="Create Account" variant="primary" type="submit" className="w-full" onClick={()=> navigate("/dashboard")} />

      </form>
    </>
  )
}

export default SignupForm
