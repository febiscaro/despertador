import { AppShell } from "../components/layout/AppShell";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

export function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <AppShell title="Perfil">
      <Card>
        <h2 className="text-lg font-bold text-slate-900">Conta</h2>
        <p className="mt-2 text-sm text-slate-700">Usuario: {user?.username}</p>
        <p className="text-sm text-slate-700">Email: {user?.email || "-"}</p>
      </Card>

      <Button
        className="bg-red-600 text-white"
        onClick={() => {
          logout();
          window.location.href = "/login";
        }}
      >
        Sair
      </Button>
    </AppShell>
  );
}
