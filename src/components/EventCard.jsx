
import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={event.image}
        alt={event.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
          {event.category}
        </span>

        <h2 className="text-xl font-bold mt-3">
          {event.title}
        </h2>

        <p className="text-gray-500 mt-2">
          Date: {event.date}
        </p>

        <p className="text-gray-500">
          Venue: {event.venue}
        </p>

        <Link
          to={`/events/${event.id}`}
          className="inline-block mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          View Details
        </Link>

      </div>
    </div>
  );
};

export default EventCard;
