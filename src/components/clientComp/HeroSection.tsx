"use client";
import React, { useState, useEffect } from "react";

interface HeroProfileProps {
  name?: string;
  avatarUrl?: string;
  roles?: string[];
  intervalMs?: number;
}

export const HeroProfile: React.FC<HeroProfileProps> = ({
  name = "Anshu Anand",
  avatarUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
  roles = ["writer", "blogger", "traveler"],
  intervalMs = 2500,
}) => {
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // Trigger fade out
      setIsVisible(false);

      // Swap text and trigger fade in after transition
      setTimeout(() => {
        setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        setIsVisible(true);
      }, 300);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [roles, intervalMs]);

  return (
    <section className="min-h-[65vh] w-full bg-white flex flex-col items-center justify-center px-4 font-sans select-none">
      {/* Avatar Container with Overlapping "Hi." */}
      <div className="relative flex flex-col items-center mb-6">
        {/* Profile Circle Image */}
        <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden flex items-center justify-center shadow-sm">
          <img
            src={avatarUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Large Bold "Hi." Badge overlapping image base */}
        <div className="relative -mt-4 md:-mt-14 pt-1 left-1.5">
          <h1 className="text-7xl md:text-8xl font-black text-red-400 tracking-tighter leading-none">
            Hi.
          </h1>
        </div>
        <div className="relative -mt-12 md:-mt-24 px-2 pt-1">
          <h1 className="text-7xl md:text-8xl font-black text-black tracking-tighter leading-none">
            Hi.
          </h1>
        </div>
      </div>

      {/* Static Subheading Line */}
      <h2 className="text-3xl md:text-4xl text-gray-900 font-normal tracking-tight mb-2">
        I am {name}
      </h2>

      {/* Animated Dynamic Role Line */}
      <div className="text-3xl md:text-4xl text-gray-900 font-normal tracking-tight flex items-center justify-center gap-2 h-12">
        <span>I am a</span>
        <span
          className={`font-bold text-black transition-all duration-300 transform ${
            isVisible
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-1 scale-95"
          }`}
        >
          {roles[roleIndex]}
        </span>
      </div>
    </section>
  );
};

export default HeroProfile;
