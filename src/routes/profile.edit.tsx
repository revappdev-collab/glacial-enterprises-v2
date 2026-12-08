import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AuthInput, PasswordField } from "@/components/AuthShell";
import { Header, Field } from "@/components/kit";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/profile/edit")({
  head: () => ({ meta: [{ title: "Edit Profile · Glacial Enterprises" }] }),
  component: EditProfileScreen,
});

function EditProfileScreen() {
  const { user, updateUser, pushToast } = useApp();
  const [firstName, setFirstName] = useState(user?.firstName ?? "");
  const [lastName, setLastName] = useState(user?.lastName ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(user?.avatar ?? "");

  if (!user) return null;

  return (
    <div className="min-h-dvh bg-background pb-6">
      <Header title="Edit Profile" fallbackTo="/profile" />
      <form
        className="px-4"
        onSubmit={(e) => {
          e.preventDefault();
          updateUser({
            firstName,
            lastName,
            email,
            phone,
            avatar: avatar || undefined,
            ...(password ? { password } : {}),
          });
          pushToast("Profile saved");
        }}
      >
        <div className="mb-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Profile photo</p>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => setAvatar(String(reader.result ?? ""));
              reader.readAsDataURL(file);
            }}
          />
          {avatar && <img src={avatar} alt="" className="mt-3 h-20 w-20 object-cover" />}
        </div>
        <Field label="Name">
          <div className="grid grid-cols-2 gap-2">
            <AuthInput value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            <AuthInput value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
        </Field>
        <Field label="Email">
          <AuthInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Phone">
          <AuthInput type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
        <PasswordField
          label="Change password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Leave blank to keep current"
        />
        <PrimaryButton type="submit" full>
          Save Changes
        </PrimaryButton>
      </form>
    </div>
  );
}
