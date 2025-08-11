import { createFileRoute, Outlet } from "@tanstack/react-router";
import { redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/_homeLayout")({
  beforeLoad: () => {
    const isAuthenticated: boolean = false;

    if (!isAuthenticated) {
      return redirect({ to: "/login" });
    }

    return;
  },
  component: HomeLayout,
});

function HomeLayout() {
  return (
    <main>
      <Outlet />
    </main>
  );
}
