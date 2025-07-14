
const events = [
    {
      title: "Intro to Git & GitHub",
      date: "Aug 25, 2025",
      location: "Auditorium Hall, BIAS",
      description: "Learn version control like a pro!",
    },
    {
      title: "Mini Code Battle",
      date: "Sept 5, 2025",
      location: "Online | HackerRank",
      description: "Fast-paced coding showdown.",
    },
    {
      title: "Web Dev Bootcamp",
      date: "Sept 15–20, 2025",
      location: "Block C Lab 1",
      description: "Learn full-stack development in 5 days.",
    },
  ];
  
  export default function UpcomingEvents() {
    return (
      <section className="py-20 bg-black text-white px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Upcoming Events
          </h2>
  
          <div className="grid gap-8 md:grid-cols-3">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-2xl p-6 border border-cyan-400/20 shadow-md hover:shadow-cyan-500/30 transition"
              >
                <h3 className="text-xl text-cyan-300 font-semibold">{event.title}</h3>
                <p className="text-sm text-gray-400 mt-2">{event.date} • {event.location}</p>
                <p className="mt-4 text-gray-300">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  