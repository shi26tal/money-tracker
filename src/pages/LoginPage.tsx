
import logo from "../assets/leaf.png";

import { useState } from "react";
import type { ModeProp } from "../types/Type";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

const LoginPage = () => {
  const [mode, setMode] = useState<ModeProp>("login");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      {/* logo */}
      <div className="flex gap-2 items-center mb-6">
        <img src={logo} alt="" />
        <span className="text-lg md:text-xl font-semibold text-primary">
          LeafLedger
        </span>
      </div>

      {/* card */}
      <div className="w-full max-w-110 bg-white border border-border rounded-2xl p-8">
        {/* tab */}
        <div className="flex bg-surface-low border border-border rounded-xl p-1 mb-6">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`w-1/2 py-2 text-sm rounded-lg transition ${
              mode === "login"
                ? "bg-white border border-border text-text-primary shadow-sm"
                : "text-text-secondary"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`w-1/2 py-2 text-sm rounded-lg transition ${
              mode === "signup"
                ? "bg-white border border-border text-text-primary shadow-sm"
                : "text-text-secondary"
            }`}
          >
            Create account
          </button>
        </div>

        {/* form based on mode */}

        {mode === "login" ? <LoginForm /> : <SignupForm />}

      </div>
    </div>
  );
};

export default LoginPage;
