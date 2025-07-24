  "use client";
  import React, { useEffect, useState } from "react";

  type EventType = {
    _id: string;
    name: string;
    date: string;
    description: string;
    image: string[];
  };

  export default function PastEvents() {
    const [events, setEvents] = useState<EventType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      fetch("https://codingclubbackend-19wy.onrender.com/api/event/list?upcoming=false")
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setEvents(data.events);
          } else {
            console.error("Failed to load events");
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error("API Error:", error);
          setLoading(false);
        });
    }, []);

    return (
      <section className="py-20 bg-black text-white px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Past Events
          </h2>

          {loading ? (
            <p className="text-center text-gray-400">Loading events...</p>
          ) : events.length === 0 ? (
            <p className="text-center text-gray-400">No past events found</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-3">
              {events.map((event, index) => (
                <div
                  key={event._id || index}
                  className="bg-gray-900 rounded-2xl p-6 border border-cyan-400/20 shadow-md hover:shadow-cyan-500/30 transition"
                >
                  {event.image && event.image.length > 0 && (
                    <img
                      src={event.image[0]}
                      alt={event.name}
                      className="rounded-lg w-full h-40 object-cover mb-4"
                    />
                  )}

                  <h3 className="text-xl text-cyan-300 font-semibold">{event.name}</h3>
                  <p className="text-sm text-gray-400 mt-2">
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                  <p className="mt-4 text-gray-300">{event.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }
