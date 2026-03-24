# Endpoints API

Base URL: `http://127.0.0.1:8000/api`

Autenticacao: `Authorization: Bearer <access_token>`

## Auth

### POST `/auth/register/`
Cria conta.

Request:
```json
{
  "username": "aluno1",
  "email": "aluno1@exemplo.com",
  "first_name": "Aluno",
  "last_name": "Teste",
  "password": "12345678",
  "password_confirm": "12345678"
}
```

### POST `/auth/login/`
Login JWT.

Request:
```json
{
  "username": "aluno1",
  "password": "12345678"
}
```

Response:
```json
{
  "refresh": "...",
  "access": "...",
  "user": {
    "id": 1,
    "username": "aluno1",
    "email": "aluno1@exemplo.com",
    "first_name": "Aluno",
    "last_name": "Teste"
  }
}
```

### POST `/auth/refresh/`
Renova access token.

### GET `/auth/me/`
Retorna perfil autenticado.

### PATCH `/auth/me/`
Atualiza campos simples do perfil.

## Alarmes

### GET `/alarms/`
Lista alarmes do usuario.

### POST `/alarms/`
Cria alarme.

Request:
```json
{
  "title": "Acordar",
  "time": "07:00:00",
  "enabled": true,
  "snooze_enabled": true,
  "snooze_minutes": 5
}
```

### GET `/alarms/{id}/`
Detalha alarme.

### PUT `/alarms/{id}/`
Edita alarme.

### DELETE `/alarms/{id}/`
Remove alarme.

### PATCH `/alarms/{id}/toggle/`
Ativa/desativa em um toque.

### PATCH `/alarms/{id}/activate/`
Forca ativo.

### PATCH `/alarms/{id}/deactivate/`
Forca inativo.

### POST `/alarms/{id}/trigger/`
Registra evento `TRIGGERED` (simulacao MVP).

### POST `/alarms/{id}/snooze/`
Registra soneca.

Request:
```json
{ "minutes": 5 }
```

### POST `/alarms/{id}/dismiss/`
Registra `DISMISSED`.

### GET `/alarms/active/`
Status de alarmes ativos para o minuto atual.

## Historico

### GET `/history/events/`
Lista eventos com filtros opcionais.

Query params opcionais:
- `start` (ISO datetime)
- `end` (ISO datetime)
- `event_type` (`TRIGGERED`, `SNOOZED_5`, `SNOOZED_10`, `DISMISSED`)

Exemplo:
`/history/events/?start=2026-03-17T00:00:00&end=2026-03-18T23:59:59`

### GET `/history/summary/`
Resumo analitico simples para dashboard administrativo.

## IoT / ESP32 (base)

### GET `/iot/devices/`
Lista dispositivos do usuario.

### POST `/iot/devices/`
Cadastra dispositivo.

Request:
```json
{
  "name": "Pulseira Quarto",
  "device_uid": "ESP32-ABC-001",
  "is_active": true
}
```

### GET `/iot/sync/?device_uid=ESP32-ABC-001`
Sincroniza alarmes ativos para o dispositivo.

### POST `/iot/events/`
Recebe evento enviado pelo dispositivo.

Request:
```json
{
  "device_uid": "ESP32-ABC-001",
  "alarm_id": 2,
  "event_type": "SNOOZED_5",
  "triggered_at": "2026-03-18T08:01:00Z",
  "metadata_json": {"source": "esp32"}
}
```

### POST `/iot/heartbeat/`
Atualiza `last_seen` e `is_active` do dispositivo.

Request:
```json
{
  "device_uid": "ESP32-ABC-001",
  "is_active": true
}
```
