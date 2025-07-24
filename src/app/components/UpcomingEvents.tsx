"use client";
import React, { useEffect, useState } from "react";

type EventType = {
  _id: string;
  name: string;
  date: string;
  description: string;
  image: string[];
};

export default function UpcomingEvents() {
  const [events, setEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetch("https://codingclubbackend-19wy.onrender.com/api/event/list?upcoming=true")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.events)) {
          setEvents(data.events);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("API Error:", error);
        setLoading(false);
      });
  }, []);

  const nextImage = () => {
    if (selectedEvent) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === selectedEvent.image.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedEvent) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? selectedEvent.image.length - 1 : prevIndex - 1
      );
    }
  };

  return (
    <section className="py-20 bg-black text-white px-6">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Upcoming Events
        </h2>

        {loading ? (
          <p className="text-center text-gray-400">Loading events...</p>
        ) : events.length === 0 ? (
          <p className="text-center text-gray-400">No upcoming events found</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {events.map((event, index) => (
              <div
                key={event._id || index}
                className="bg-gray-900 rounded-2xl p-6 border border-cyan-400/20 shadow-md hover:shadow-cyan-500/30 transition"
              >
                {event.image?.length > 0 && (
                  <img
                    src={event.image[0]}
                    alt={event.name}
                    className="rounded-lg w-full h-40 object-cover mb-4 cursor-pointer"
                    onClick={() => {
                      setSelectedEvent(event);
                      setCurrentImageIndex(0);
                    }}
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

      {/* Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <div
            className="relative max-w-3xl w-full p-6 animate-slideBounceUp"
            style={{ animation: "slideBounceUp 0.6s ease-out forwards" }}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-white text-4xl z-50 cursor-pointer hover:text-red-400"
              onClick={() => setSelectedEvent(null)}
            >
              &times;
            </button>

            {/* Main Image */}
            <div className="relative mb-6">
              <img
                src={selectedEvent.image[currentImageIndex]}
                alt={`Slide ${currentImageIndex + 1}`}
                className="w-full h-[70vh] object-contain rounded"
              />
            </div>

            {/* Arrows + Thumbnails Centered */}
            <div className="flex items-center justify-center gap-4 mt-4">
              {/* Left Arrow */}
              <div className="w-12 flex justify-center">
                <button
                  onClick={prevImage}
                  className="text-4xl text-white font-bold hover:text-cyan-300 cursor-pointer"
                >
                  &#10094;
                </button>
              </div>

              {/* Thumbnails Centered */}
              <div className="flex-1 flex justify-center">
                <div className="flex gap-3 overflow-x-auto max-w-[80%] py-2 px-2 scrollbar-thin scrollbar-thumb-cyan-600 scrollbar-track-gray-800">
                  {selectedEvent.image.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      className={`w-20 h-20 object-cover rounded-md border flex-shrink-0 cursor-pointer ${
                        idx === currentImageIndex ? "border-cyan-400" : "border-gray-700"
                      }`}
                      onClick={() => setCurrentImageIndex(idx)}
                    />
                  ))}
                </div>
              </div>

              {/* Right Arrow */}
              <div className="w-12 flex justify-center">
                <button
                  onClick={nextImage}
                  className="text-4xl text-white font-bold hover:text-cyan-300 cursor-pointer"
                >
                  &#10095;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bounce Animation */}
      <style jsx>{`
        @keyframes slideBounceUp {
          0% {
            opacity: 0;
            transform: translateY(100px) scale(0.95);
          }
          60% {
            opacity: 1;
            transform: translateY(-10px) scale(1.02);
          }
          80% {
            transform: translateY(5px) scale(0.98);
          }
          100% {
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </section>
  );
}
