# VibraWake MVP

Sistema de despertar acessivel com pulseira vibratoria e integracao IoT.

## Stack

- Frontend: React + Vite + Tailwind + PWA (`vite-plugin-pwa`)
- Backend: Django + Django REST Framework + JWT
- Banco: SQLite (dev), pronto para PostgreSQL via variaveis de ambiente
- Comunicacao: REST/JSON

## Arquitetura resumida

- `backend/apps/accounts`: cadastro, login JWT, refresh, perfil
- `backend/apps/alarms`: CRUD de alarmes, tela de alarme ativo, eventos/historico
- `backend/apps/devices`: base IoT para ESP32 (sync, evento do dispositivo, heartbeat)
- `frontend/src/pages`: telas mobile-first do MVP
- `docs/endpoints.md`: referencia de API
- `docs/esp32-integration.md`: contrato para firmware futuro

## Estrutura de pastas

```text
/despertador
  /backend
  /frontend
  /docs
```

## Requisitos

- Python 3.14+
- Node 20+
- npm 11+

## Como rodar (Backend)

1. Entrar na pasta:

```bash
cd backend
```

2. Copiar ambiente:

```bash
copy .env.example .env
```

3. Instalar dependencias:

```bash
py -3 -m pip install -r requirements.txt
```

4. Aplicar migrations:

```bash
py -3 manage.py migrate
```

5. (Opcional) Popular dados demo:

```bash
py -3 scripts/seed_demo_data.py
```

6. Rodar servidor:

```bash
py -3 manage.py runserver 127.0.0.1:8000
```

## Como rodar (Frontend)

1. Entrar na pasta:

```bash
cd frontend
```

2. Copiar ambiente:

```bash
copy .env.example .env
```

3. Instalar dependencias:

```bash
npm install
```

4. Rodar app:

```bash
npm run dev
```

Frontend default: `http://127.0.0.1:5173`

## Credenciais demo (seed)

- usuario: `demo`
- senha: `demo12345`

## Funcionalidades MVP implementadas

- cadastro e login
- persistencia de sessao com JWT (access/refresh)
- CRUD completo de alarmes
- ativar/desativar alarme
- soneca 5/10 minutos
- tela de alarme ativo
- historico de eventos com filtro por periodo
- PWA instalavel
- endpoints IoT para sync/eventos/heartbeat

## Comandos uteis

```bash
# backend
py -3 manage.py check

# frontend
npm run build
```

## Documentacao adicional

- Endpoints: [`docs/endpoints.md`](docs/endpoints.md)
- Integracao ESP32: [`docs/esp32-integration.md`](docs/esp32-integration.md)
- Arquitetura: [`docs/architecture.md`](docs/architecture.md)
