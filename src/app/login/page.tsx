import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = { title: "Log in — RentEase" };

export default function LoginPage() {
  return (
    <AuthShell title={<>Welcome <span className="text-muted">back</span></>} subtitle="Log in to manage your rentals, applications and messages.">
      <LoginForm />
    </AuthShell>
  );
}
