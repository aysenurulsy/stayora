import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const LAST_BOOKING_KEY = 'stayora_last_reservation_v1';
const HISTORY_KEY = 'stayora_reservation_history_v1';

const ReservationContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function ReservationProvider({ children }) {
  const [lastReservation, setLastReservation] = useState(() =>
    readJson(LAST_BOOKING_KEY, null)
  );
  const [reservationHistory, setReservationHistory] = useState(() =>
    readJson(HISTORY_KEY, [])
  );

  useEffect(() => {
    try {
      if (lastReservation) {
        window.localStorage.setItem(
          LAST_BOOKING_KEY,
          JSON.stringify(lastReservation)
        );
      }
      window.localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(reservationHistory)
      );
    } catch {
      // Ignore storage errors
    }
  }, [lastReservation, reservationHistory]);

  const saveReservation = useCallback((booking) => {
    setLastReservation(booking);
    setReservationHistory((prev) => [booking, ...prev].slice(0, 10));
  }, []);

  return (
    <ReservationContext.Provider
      value={{
        lastReservation,
        reservationHistory,
        saveReservation,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error('useReservation must be used inside ReservationProvider');
  }
  return ctx;
}
