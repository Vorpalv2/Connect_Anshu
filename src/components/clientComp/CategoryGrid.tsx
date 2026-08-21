import React from "react";

export interface CategoryCardProps {
  title: string;
  image: string;
  href: string;
}

const DEFAULT_CARDS: CategoryCardProps[] = [
  {
    title: "ABOUT ME",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    href: "#about",
  },
  {
    title: "LIFE",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800",
    href: "#life",
  },
  {
    title: "TRAVEL",
    image:
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800",
    href: "#travel",
  },
  {
    title: "FOLLOW ON INSTAGRAM",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800",
    href: "#instagram",
  },
];

interface CategoryGridProps {
  cards?: CategoryCardProps[];
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  cards = DEFAULT_CARDS,
}) => {
  return (
    <section className="w-full">
      {/* Flex container that allows items to wrap without gaps */}
      <div className="flex flex-wrap w-full">
        {cards.map((card, index) => (
          <a
            key={index}
            href={card.href}
            /* 
               w-1/2     -> 50% width (2 cards per row on mobile)
               lg:w-1/4  -> 25% width (4 cards per row on desktop)
            */
            className="group relative block w-1/2 lg:w-1/4 aspect-square overflow-hidden bg-gray-200"
          >
            {/* Background Image */}
            <img
              src={card.image}
              alt={card.title}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-165"
            />

            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/35" />

            {/* Centered Text */}
            <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
              <span className="text-white text-xs sm:text-sm md:text-base font-semibold tracking-widest uppercase transition-transform duration-300 group-hover:scale-105">
                {card.title}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
