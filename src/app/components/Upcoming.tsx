const openSourceProjects = [
    {
      title: "BiasHub",
      description: "An open-source GitHub dashboard for club member activities.",
      link: "#",
    },
    {
      title: "BiasUI",
      description: "A custom React UI library for internal tools.",
      link: "#",
    },
    {
      title: "Hackathon Portal",
      description: "A portal to manage all club competitions and leaderboards.",
      link: "#",
    },
  ];
  
  export default function UpcomingProjects() {
    return (
      <section className="bg-gray-950 text-white py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Upcoming Open Source Projects
          </h2>
  
          <div className="grid gap-8 md:grid-cols-3">
            {openSourceProjects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-2xl p-6 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/30 transition"
              >
                <h3 className="text-2xl font-semibold text-cyan-300 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <a
                  href={project.link}
                  className="inline-block px-4 py-2 text-sm bg-cyan-600 hover:bg-cyan-500 rounded-full text-white"
                >
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  