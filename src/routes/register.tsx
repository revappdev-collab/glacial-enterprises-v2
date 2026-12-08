import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthInput, AuthShell, PasswordField } from "@/components/AuthShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Field } from "@/components/kit";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create Account · Glacial Enterprises" }] }),
  component: RegisterScreen,
});

function RegisterScreen() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [referral, setReferral] = useState("");
  const [agree, setAgree] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    register({ fullName, email, phone, password, referralCode: referral });
    setSuccess(true);
    window.setTimeout(() => {
      void navigate({ to: "/home" });
    }, 900);
  };

  if (success) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-6">
        <div className="animate-check flex h-20 w-20 items-center justify-center rounded-none border-4 border-ice font-display text-4xl text-primary">
          ✓
        </div>
        <h1 className="mt-4 font-display text-2xl">You&apos;re in</h1>
        <p className="mt-2 text-sm text-muted-foreground">Welcome credit added — your prepaid card is on the way…</p>
      </div>
    );
  }

  return (
    <AuthShell
      title="Create Your Account"
      subtitle="Sign up for a prepaid card, welcome credit, and exclusive offers"
      footer={
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Log In
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} noValidate>
        <Field label="Full Name">
          <AuthInput value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </Field>
        <Field label="Email">
          <AuthInput value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Phone Number">
          <AuthInput value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
        <PasswordField label="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <PasswordField label="Confirm Password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        <Field label="Referral code (optional)">
          <AuthInput value={referral} onChange={(e) => setReferral(e.target.value)} placeholder="GLACIAL-XXXX" />
        </Field>
        <label className="mb-4 flex items-start gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded-none accent-primary"
          />
          <span>
            I agree to the{" "}
            <Link to="/terms" className="font-semibold text-primary">
              Terms & Privacy Policy
            </Link>
          </span>
        </label>
        <PrimaryButton type="submit" full>
          Create Account
        </PrimaryButton>
      </form>
    </AuthShell>
  );
}
