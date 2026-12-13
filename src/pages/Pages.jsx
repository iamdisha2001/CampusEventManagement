
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import EventCard from "../components/EventCard";

// 1. HOME PAGE
export const Home = () => {
  const { events } = useEvents();

  return (
    <div>
      <section className="bg-indigo-700 text-white text-center py-24 px-5">
        <h1 className="text-4xl md:text-5xl font-bold">
          Campus Event Management System
        </h1>

        <p className="mt-5 text-lg">
          Discover events, participate and make memories.
        </p>

        <Link
          to="/events"
          className="inline-block bg-white text-indigo-700 px-6 py-3 mt-8 rounded-lg font-bold"
        >
          Explore Events
        </Link>
      </section>

      <section className="p-8 md:p-12">
        <h2 className="text-3xl font-bold mb-8">
          Upcoming Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.slice(0, 3).map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
};


// 2. ALL EVENTS PAGE
export const AllEvents = () => {
  const { events } = useEvents();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    "All",
    ...new Set(events.map(event => event.category))
  ];

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-6">
        All College Events
      </h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border p-3 rounded-lg flex-1"
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="border p-3 rounded-lg"
        >
          {categories.map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p>No events found.</p>
        )}
      </div>
    </div>
  );
};


// 3. EVENT DETAILS PAGE
export const EventDetails = () => {
  const { id } = useParams();
  const { events } = useEvents();
  const { user } = useAuth();

  const event = events.find(item => item.id === Number(id));

  if (!event) {
    return <p className="p-10">Event not found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-72 object-cover rounded-xl"
      />

      <h1 className="text-3xl font-bold mt-6">
        {event.title}
      </h1>

      <p className="mt-4">{event.description}</p>

      <div className="bg-white shadow rounded-lg p-5 mt-6 space-y-3">
        <p><b>Category:</b> {event.category}</p>
        <p><b>Date:</b> {event.date}</p>
        <p><b>Time:</b> {event.time}</p>
        <p><b>Venue:</b> {event.venue}</p>
        <p><b>Capacity:</b> {event.capacity}</p>
      </div>

      {user?.role === "student" && (
        <Link
          to={`/register/${event.id}`}
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg mt-6"
        >
          Register Now
        </Link>
      )}

      {!user && (
        <Link
          to="/login"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg mt-6"
        >
          Login to Register
        </Link>
      )}
    </div>
  );
};


// 4. STUDENT REGISTRATION PAGE
export const StudentRegistration = () => {
  const { id } = useParams();
  const { events, registrations, registerStudent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  const event = events.find(item => item.id === Number(id));

  const alreadyRegistered = registrations.some(
    r => r.eventId === Number(id) && r.email === user?.email
  );

  const eventRegistrations = registrations.filter(
    r => r.eventId === Number(id)
  ).length;

  const [phone, setPhone] = useState("");

  if (!user || user.role !== "student") {
    return <p className="p-10">Please log in as a student.</p>;
  }

  if (!event) {
    return <p className="p-10">Event not found.</p>;
  }

  const handleSubmit = e => {
    e.preventDefault();

    if (alreadyRegistered) {
      alert("You have already registered for this event.");
      return;
    }

    if (eventRegistrations >= event.capacity) {
      alert("Sorry, this event is full.");
      return;
    }

    registerStudent({
      id: Date.now(),
      eventId: event.id,
      eventTitle: event.title,
      studentName: user.name,
      email: user.email,
      phone,
      date: new Date().toISOString(),
      status: "Registered"
    });

    alert("Registration successful!");
    navigate("/my-registrations");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-2xl font-bold mb-6">
          Event Registration
        </h1>

        <p className="mb-4">
          <b>Event:</b> {event.title}
        </p>

        <p className="mb-5">
          <b>Student:</b> {user.name}
        </p>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2">Email</label>

          <input
            value={user.email}
            readOnly
            className="w-full border p-3 rounded-lg mb-4 bg-gray-100"
          />

          <label className="block mb-2">Phone Number</label>

          <input
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            placeholder="Enter 10-digit phone number"
            className="w-full border p-3 rounded-lg mb-5"
          />

          <button
            type="submit"
            disabled={alreadyRegistered || eventRegistrations >= event.capacity}
            className="w-full bg-indigo-600 text-white p-3 rounded-lg disabled:bg-gray-400"
          >
            {alreadyRegistered
              ? "Already Registered"
              : eventRegistrations >= event.capacity
                ? "Event Full"
                : "Confirm Registration"}
          </button>
        </form>
      </div>
    </div>
  );
};


// 5. MY REGISTRATIONS PAGE
export const MyRegistrations = () => {
  const { registrations } = useEvents();
  const { user } = useAuth();

  const myEvents = registrations.filter(
    r => r.email === user?.email
  );

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-6">
        My Registrations
      </h1>

      {myEvents.length === 0 ? (
        <p>You have not registered for any events yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="w-full text-left">
            <thead className="bg-indigo-100">
              <tr>
                <th className="p-4">Event</th>
                <th className="p-4">Registration Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {myEvents.map(reg => (
                <tr key={reg.id} className="border-t">
                  <td className="p-4">{reg.eventTitle}</td>
                  <td className="p-4">
                    {new Date(reg.date).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-green-700 font-semibold">
                    {reg.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};


// 6. STUDENT DASHBOARD
export const StudentDashboard = () => {
  const { events, registrations } = useEvents();
  const { user } = useAuth();

  const myCount = registrations.filter(
    r => r.email === user?.email
  ).length;

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        Welcome, {user?.name}!
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">
        <div className="bg-white shadow p-6 rounded-xl">
          <h3>Total Events</h3>
          <p className="text-3xl font-bold text-indigo-700">
            {events.length}
          </p>
        </div>

        <div className="bg-white shadow p-6 rounded-xl">
          <h3>My Registrations</h3>
          <p className="text-3xl font-bold text-green-600">
            {myCount}
          </p>
        </div>

        <div className="bg-white shadow p-6 rounded-xl">
          <h3>Available Events</h3>
          <p className="text-3xl font-bold text-blue-600">
            {events.length}
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-5">
        Explore Events
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.slice(0, 3).map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};


// 7. ADMIN DASHBOARD
export const AdminDashboard = () => {
  const { events, registrations } = useEvents();

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-6 shadow rounded-xl">
          <h3>Total Events</h3>
          <p className="text-3xl font-bold text-indigo-700">
            {events.length}
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded-xl">
          <h3>Total Registrations</h3>
          <p className="text-3xl font-bold text-green-600">
            {registrations.length}
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded-xl">
          <h3>Categories</h3>
          <p className="text-3xl font-bold text-blue-600">
            {[...new Set(events.map(e => e.category))].length}
          </p>
        </div>
      </div>

      <Link
        to="/manage-events"
        className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg mt-8"
      >
        Manage Events
      </Link>
    </div>
  );
};


// 8. ADD / EDIT / DELETE EVENTS
export const ManageEvents = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();

  const emptyForm = {
    title: "",
    category: "Technology",
    date: "",
    time: "",
    venue: "",
    description: "",
    capacity: 50,
    image: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const handleSubmit = e => {
    e.preventDefault();

    const data = {
      ...form,
      capacity: Number(form.capacity),
      image: form.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"
    };

    if (editId !== null) {
      updateEvent(editId, data);
      setEditId(null);
      alert("Event updated successfully!");
    } else {
      addEvent(data);
      alert("Event added successfully!");
    }

    setForm(emptyForm);
  };

  const handleEdit = event => {
    setEditId(event.id);
    setForm({
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      venue: event.venue,
      description: event.description,
      capacity: event.capacity,
      image: event.image
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-6">
        Manage Events
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-xl p-6 mb-10 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <h2 className="text-xl font-bold md:col-span-2">
          {editId !== null ? "Edit Event" : "Add New Event"}
        </h2>

        <input
          placeholder="Event Title"
          value={form.title}
          onChange={e => setForm({...form, title: e.target.value})}
          required
          className="border p-3 rounded"
        />

        <select
          value={form.category}
          onChange={e => setForm({...form, category: e.target.value})}
          className="border p-3 rounded"
        >
          <option>Technology</option>
          <option>Cultural</option>
          <option>Workshop</option>
          <option>Sports</option>
          <option>Academic</option>
        </select>

        <input
          type="date"
          value={form.date}
          onChange={e => setForm({...form, date: e.target.value})}
          required
          className="border p-3 rounded"
        />

        <input
          placeholder="Time"
          value={form.time}
          onChange={e => setForm({...form, time: e.target.value})}
          required
          className="border p-3 rounded"
        />

        <input
          placeholder="Venue"
          value={form.venue}
          onChange={e => setForm({...form, venue: e.target.value})}
          required
          className="border p-3 rounded"
        />

        <input
          type="number"
          min="1"
          placeholder="Capacity"
          value={form.capacity}
          onChange={e => setForm({...form, capacity: e.target.value})}
          required
          className="border p-3 rounded"
        />

        <input
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={e => setForm({...form, image: e.target.value})}
          className="border p-3 rounded md:col-span-2"
        />

        <textarea
          placeholder="Event Description"
          value={form.description}
          onChange={e => setForm({...form, description: e.target.value})}
          required
          className="border p-3 rounded md:col-span-2"
        />

        <button className="bg-indigo-600 text-white p-3 rounded-lg">
          {editId !== null ? "Update Event" : "Add Event"}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm(emptyForm);
            }}
            className="bg-gray-500 text-white p-3 rounded-lg"
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h2 className="text-2xl font-bold mb-5">
        Existing Events
      </h2>

      <div className="space-y-4">
        {events.map(event => (
          <div
            key={event.id}
            className="bg-white shadow rounded-xl p-5 flex flex-col sm:flex-row justify-between gap-4"
          >
            <div>
              <h3 className="font-bold text-lg">{event.title}</h3>
              <p>{event.date} | {event.venue}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleEdit(event)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => {
                  if (window.confirm("Delete this event?")) {
                    deleteEvent(event.id);
                  }
                }}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


// 9. LOGIN PAGE
export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = e => {
    e.preventDefault();

    const success = login(email, password, name);

    if (success) {
      if (email === "admin@college.com") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } else {
      alert("Please enter valid login details.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-5">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-xl p-8 rounded-xl w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <label className="block mb-2">Student Name (for students)</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your name"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <label className="block mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter email"
          required
          className="w-full border p-3 rounded-lg mb-4"
        />

        <label className="block mb-2">Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter password"
          required
          className="w-full border p-3 rounded-lg mb-5"
        />

        <button className="w-full bg-indigo-600 text-white p-3 rounded-lg">
          Login
        </button>

        <p className="text-xs text-gray-500 mt-4">
          Demo admin: admin@college.com / admin123
        </p>
      </form>
    </div>
  );
};
