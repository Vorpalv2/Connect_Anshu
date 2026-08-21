import React from 'react';
import { MessageSquareText, MessageCircleHeart } from 'lucide-react';

interface FooterProps {
  name?: string;
  tagline?: string;
  authorName?: string;
  authorUrl?: string;
}

export const Footer: React.FC<FooterProps> = ({
  name = 'Anshu Anand',
  tagline = 'JUST LIVING THE LIFE AS IT GOES BY',
  // authorName = 'Pixelwars',
  // authorUrl = '#',
}) => {
  return (
    <>
      {/* Import stylized signature font */}
      {/*<link
        href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap"
        rel="stylesheet"
      />*/}

      <footer className="w-full bg-white border-t border-gray-100 py-16 px-4 font-sans flex flex-col items-center justify-center text-center">

        {/* Stylized Logo Name */}
        <a
          href="#"
          className="text-4xl md:text-5xl text-black tracking-tight select-none transition-transform hover:scale-105 mb-2"
          style={{ fontFamily: "'Caveat', cursive" }}
        >
          {name}
        </a>

        {/* Subtitle / Tagline */}
        <p className="text-[10px] sm:text-xs font-medium tracking-[0.3em] text-gray-300 uppercase mb-8">
          {tagline}
        </p>

        {/* Social Icons Bar */}
        {/* Bottom Credit Text */}
        {/*<p className="text-xs text-gray-500 font-normal">
          crafted with <span className="text-gray-700">♡</span> by{' '}
          <a
            href={authorUrl}
            className="text-black font-medium hover:underline transition-all"
          >
            {authorName}
          </a>
        </p>*/}

      </footer>
    </>
  );
};

export default Footer;
