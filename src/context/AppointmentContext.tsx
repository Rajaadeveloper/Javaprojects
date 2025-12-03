import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

export interface Appointment {
  id: number;
  doctorId: number;
  date: string;
  time: string;
  status: string;
}

interface AppointmentContextType {
  appointments: Appointment[];
  addAppointment: (apt: Appointment) => void;
  loadAppointments: () => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const AppointmentProvider = ({ children }: { children: ReactNode }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    try {
      const stored = JSON.parse(localStorage.getItem("appointments") || "[]");
      if (Array.isArray(stored) && stored.length > 0) {
        setAppointments(stored as Appointment[]);
        return;
      }
    } catch (e) {
      console.warn("Failed to read appointments from storage:", e);
    }

    // Default sample if none available
    setAppointments([
      { id: 1, doctorId: 1, date: "2025-12-04", time: "10:00 AM", status: "UPCOMING" },
    ]);
  };

  const addAppointment = (apt: Appointment) => {
    try {
      const updated = [...appointments, apt];
      setAppointments(updated);
      // Also persist to localStorage
      localStorage.setItem("appointments", JSON.stringify(updated));
      console.log("Appointment added:", apt);
    } catch (e) {
      console.warn("Failed to add appointment:", e);
    }
  };

  return (
    <AppointmentContext.Provider value={{ appointments, addAppointment, loadAppointments }}>
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointments = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error("useAppointments must be used within AppointmentProvider");
  }
  return context;
};
