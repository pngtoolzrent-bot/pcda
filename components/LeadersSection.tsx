import Image from "next/image";
import type { Leader } from "@/lib/types";

interface LeadersSectionProps {
  leaders: Leader[];
}

export default function LeadersSection({ leaders }: LeadersSectionProps) {
  if (!leaders || leaders.length === 0) return null;

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="section-label mb-3">Our Leadership</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900">
            Guided by Community
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {leaders.map((leader, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-8 bg-sand-50 border border-sand-200"
            >
              {/* Avatar */}
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-5 ring-4 ring-forest-200">
                {leader.imageUrl ? (
                  <Image
                    src={leader.imageUrl}
                    alt={leader.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-forest-700 flex items-center justify-center">
                    <span className="font-display text-white text-2xl font-bold">
                      {leader.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                )}
              </div>

              <h3 className="font-display text-xl font-bold text-forest-900 mb-1">
                {leader.name}
              </h3>
              <p className="section-label text-earth-600 mb-4">{leader.title}</p>
              {leader.bio && (
                <p className="font-body text-sm text-stone-600 leading-relaxed">
                  {leader.bio}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
