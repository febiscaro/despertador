import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const tabs = [
  { to: "/", label: "Dash" },
  { to: "/alarms", label: "Cadastro" },
  { to: "/history", label: "Historico" },
  { to: "/profile", label: "Perfil" },
];

export function AppShell({ title, children }) {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="mx-auto min-h-screen w-full max-w-6xl p-4 md:p-6">
      <div className="grid min-h-[calc(100vh-2rem)] grid-cols-1 gap-4 md:grid-cols-[240px_1fr]">
        <aside className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                {user?.username?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{user?.username || "usuario"}</p>
                <p className="text-xs text-slate-500">VibraWake</p>
              </div>
            </div>
          </div>

          <nav className="mt-4 space-y-2">
            {tabs.map((tab) => {
              const active = location.pathname === tab.to || location.pathname.startsWith(`${tab.to}/`);
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    active ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
          <header className="border-b border-slate-100 px-4 py-4 md:px-6">
            <h1 className="text-xl font-black text-slate-900">{title}</h1>
          </header>
          <main className="space-y-4 p-4 md:p-6">{children}</main>
        </section>
      </div>
    </div>
  );
}
