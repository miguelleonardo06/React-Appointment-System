import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "@/components/forms/loginForm";

export const Route = createFileRoute("/_authLayout/login")({
  component: LoginPage,
});

function LoginPage() {
  return (
    <main className="w-screen h-screen flex justify-center items-center">
      <LoginForm />
    </main>
  );
}
