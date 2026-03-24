# Integracao futura com ESP32

## Objetivo

Permitir que o ESP32 sincronize alarmes, reporte eventos e mantenha status online.

## Fluxo recomendado (futuro)

1. Provisionar dispositivo com `device_uid` e um segredo/token proprio
2. Dispositivo autentica e chama endpoint de sync
3. Backend retorna alarmes ativos para gravar localmente no ESP32
4. Ao disparar na pulseira vibratoria, ESP32 envia evento
5. ESP32 envia heartbeat periodico para atualizar `last_seen`

## Endpoints ja preparados

- `GET /api/iot/sync/?device_uid=<uid>`: baixar agenda de alarmes ativos
- `POST /api/iot/events/`: enviar evento (TRIGGERED/SNOOZED_5/SNOOZED_10/DISMISSED)
- `POST /api/iot/heartbeat/`: status online

## Exemplo de ciclo ESP32

1. Boot -> heartbeat
2. Sync de alarmes
3. Loop de verificacao de horario
4. Se alarme disparar -> aciona vibracao + POST evento `TRIGGERED`
5. Se usuario adiar/encerrar na pulseira -> POST evento correspondente
6. Heartbeat a cada 60s

## Seguranca recomendada para proxima iteracao

- trocar JWT de usuario por token de dispositivo
- limitar endpoint por `device_uid`
- assinar requests com segredo por dispositivo
- aplicar rate-limit

## Payload minimo para firmware

Para cada alarme no sync:

```json
{
  "id": 1,
  "title": "Acordar",
  "time": "07:00:00",
  "enabled": true,
  "snooze_enabled": true,
  "snooze_minutes": 5
}
```

Com isso, firmware pode montar agenda local e funcionar mesmo em perda momentanea de rede.
