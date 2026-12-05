import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = { title: "Create account — RentEase" };

export default function RegisterPage() {
  return (
    <AuthShell title={<>Create your <span className="text-muted">account</span></>} subtitle="Join as a tenant to find a home, or as a landlord to list your property.">
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
