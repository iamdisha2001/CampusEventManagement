
import { createContext, useContext, useState } from "react";
import sampleEvents from "../utils/sampleEvents";
import { getData, saveData } from "../utils/storage";

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    const saved = getData("events", null);

    if (saved === null) {
      saveData("events", sampleEvents);
      return sampleEvents;
    }

    return saved;
  });

  const [registrations, setRegistrations] = useState(
    () => getData("registrations", [])
  );

  const addEvent = (event) => {
    const updated = [...events, { ...event, id: Date.now() }];
    setEvents(updated);
    saveData("events", updated);
  };

  const updateEvent = (id, data) => {
    const updated = events.map((event) =>
      event.id === id ? { ...event, ...data } : event
    );

    setEvents(updated);
    saveData("events", updated);
  };

  const deleteEvent = (id) => {
    const updated = events.filter((event) => event.id !== id);
    setEvents(updated);
    saveData("events", updated);

    const remaining = registrations.filter(
      (registration) => registration.eventId !== id
    );

    setRegistrations(remaining);
    saveData("registrations", remaining);
  };

  const registerStudent = (registration) => {
    const updated = [...registrations, registration];
    setRegistrations(updated);
    saveData("registrations", updated);
  };

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        addEvent,
        updateEvent,
        deleteEvent,
        registerStudent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => useContext(EventContext);
