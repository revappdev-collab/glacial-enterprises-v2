import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthInput, AuthShell, PasswordField, SocialAuth } from "@/components/AuthShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Field } from "@/components/kit";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log In · Glacial Enterprises" }] }),
  component: LoginScreen,
});

function LoginScreen() {
  const { login, pushToast } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const goHome = () => {
    login(email, password);
    void navigate({ to: "/home" });
  };

  return (
    <AuthShell
      title="Welcome Back"
      subtitle="Log in for your prepaid card, promo credits, and exclusive offers"
      showBack={false}
      footer={
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-primary">
            Register
          </Link>
        </p>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          goHome();
        }}
        noValidate
      >
        <Field label="Email / Phone">
          <AuthInput
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            autoComplete="email"
          />
        </Field>
        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
        <div className="mb-4 text-right">
          <Link to="/forgot-password" className="text-sm font-semibold text-primary">
            Forgot Password?
          </Link>
        </div>
        <PrimaryButton type="submit" full>
          Log In
        </PrimaryButton>
      </form>
      <SocialAuth onContinue={goHome} />
    </AuthShell>
  );
}
