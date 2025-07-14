"use client";
import { useEffect, useState } from "react";

const stats = [
  { label: "Members", value: 90 },
  { label: "Projects", value: 24 },
  { label: "Hackathons Won", value: 3 },
  { label: "GitHub Contributions", value: 1400 },
];

export default function ClubStats() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const intervals = stats.map((stat, i) =>
      setInterval(() => {
        setCounts((prev) =>
          prev.map((count, index) =>
            index === i && count < stat.value ? count + Math.ceil(stat.value / 40) : count
          )
        );
      }, 50)
    );
    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {stats.map((stat, i) => (
          <div key={i}>
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-400 drop-shadow-lg">
              {counts[i]}+
            </h2>
            <p className="mt-2 text-gray-400 uppercase tracking-wide">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
