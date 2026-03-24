import { useCallback, useEffect, useRef, useState } from "react";

import { getActiveAlarms } from "../api/alarmsApi";

export function useAlarmRunner(enabled = true) {
  const [activeAlarm, setActiveAlarm] = useState(null);
  const timerRef = useRef(null);

  const checkNow = useCallback(async () => {
    if (!enabled) return null;
    try {
      const payload = await getActiveAlarms();
      const first = payload?.alarms?.[0] || null;
      setActiveAlarm(first);
      return first;
    } catch {
      return null;
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return undefined;

    checkNow();
    timerRef.current = setInterval(checkNow, 20000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [enabled, checkNow]);

  return { activeAlarm, checkNow };
}
