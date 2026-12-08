import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthInput, AuthShell } from "@/components/AuthShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Field } from "@/components/kit";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Forgot Password · Glacial Enterprises" }] }),
  component: ForgotPasswordScreen,
});

function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      title="Reset Password"
      subtitle="Enter the email on your account and we'll send a reset link."
    >
      {sent ? (
        <div className="border border-border bg-card p-4">
          <p className="text-sm text-foreground">
            If an account exists for <strong>{email}</strong>, a reset link is on its way.
          </p>
          <Link to="/login" className="mt-4 inline-block text-sm font-semibold text-primary">
            Back to Log In
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <Field label="Email">
            <AuthInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Field>
          <PrimaryButton type="submit" full>
            Send Reset Link
          </PrimaryButton>
        </form>
      )}
    </AuthShell>
  );
}
