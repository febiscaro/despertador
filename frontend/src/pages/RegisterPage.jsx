import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    password_confirm: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.password !== form.password_confirm) {
      setError("As senhas nao conferem.");
      return;
    }

    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch {
      setError("Falha ao criar conta. Verifique os dados.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-6">
      <h1 className="mb-4 text-center text-2xl font-black text-brand-700">Criar conta</h1>

      <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <InputField label="Usuario" value={form.username} onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))} required />
        <InputField label="Email" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
        <InputField label="Nome" value={form.first_name} onChange={(e) => setForm((p) => ({ ...p, first_name: e.target.value }))} />
        <InputField label="Sobrenome" value={form.last_name} onChange={(e) => setForm((p) => ({ ...p, last_name: e.target.value }))} />
        <InputField label="Senha" type="password" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} required />
        <InputField
          label="Confirmar senha"
          type="password"
          value={form.password_confirm}
          onChange={(e) => setForm((p) => ({ ...p, password_confirm: e.target.value }))}
          required
        />

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <Button type="submit" className="bg-brand-600 text-white" disabled={loading}>
          {loading ? "Salvando..." : "Cadastrar"}
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-600">
        Ja tem conta?{" "}
        <Link to="/login" className="font-semibold text-brand-700">
          Entrar
        </Link>
      </p>
    </div>
  );
}
