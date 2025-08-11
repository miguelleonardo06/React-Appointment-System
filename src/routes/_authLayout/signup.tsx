import { SignupForm } from "@/components/forms/signupForm";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authLayout/signup")({
  component: SignupPage,
});

function SignupPage() {
  return (
    <main className="w-screen h-screen flex justify-center items-center">
      <SignupForm />
    </main>
  );
}
