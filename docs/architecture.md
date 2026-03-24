# Arquitetura

## Visao geral

Monorepo simples com `backend` e `frontend`.

- Backend exposto em `http://127.0.0.1:8000/api`
- Frontend PWA em `http://127.0.0.1:5173`

## Backend

- Django + DRF
- JWT com `djangorestframework-simplejwt`
- Apps:
  - `accounts`: autenticacao
  - `alarms`: alarmes e historico
  - `devices`: camada IoT para ESP32

## Banco e expansao

- SQLite no dev
- Toggle para PostgreSQL por `.env` (`DB_ENGINE=postgres`)

## Frontend

- React + Vite
- Tailwind CSS
- Roteamento com `react-router-dom`
- Auth state em contexto
- Cliente HTTP com refresh automatico de token
- PWA com service worker e manifesto

## Fluxo principal

1. Usuario cria conta e faz login
2. App salva JWT e mantém sessao
3. Usuario cria/edita alarmes
4. Quando alarme dispara, tela ativa permite adiar/encerrar
5. Acoes geram `AlarmEvent`
6. Historico lista eventos e permite filtro por data
7. ESP32 futuro consumira endpoints IoT para sincronizacao e telemetria
