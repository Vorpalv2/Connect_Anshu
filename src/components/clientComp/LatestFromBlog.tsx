import Link from "next/link";

export interface BlogPost {
  id: string | number;
  day: string;
  month: string;
  title: string;
  image: string;
  href?: string;
}

const DEFAULT_POSTS: BlogPost[] = [
  {
    id: 1,
    day: '17',
    month: 'MAY',
    title: 'Gathering with old friends',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600',
    href: '#',
  },
  {
    id: 2,
    day: '03',
    month: 'APR',
    title: 'Notes On Life',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600',
    href: '#',
  },
  {
    id: 3,
    day: '09',
    month: 'JAN',
    title: 'Minimalist Living Tips',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=600',
    href: '#',
  },
  {
    id: 4,
    day: '14',
    month: 'JUN',
    title: 'History of The Beloved Machine',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600',
    href: '#',
  },
  {
    id: 5,
    day: '22',
    month: 'FEB',
    title: 'Mastering Photography',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
    href: '#',
  },
];

interface LatestPostsProps {
  posts?: BlogPost[];
  onSeeAllClick?: () => void;
}

export const LatestFromBlog: React.FC<LatestPostsProps> = ({
  posts = DEFAULT_POSTS,
  onSeeAllClick,
}) => {
  return (
    <section className="w-full max-w-2xl mx-auto px-4 py-8 flex flex-col items-center bg-white">

      {/* Section Header */}
      <h2 className="text-xs sm:text-sm font-medium tracking-[0.25em] text-gray-400 uppercase mb-12 text-center">
        LATEST FROM THE BLOG
      </h2>

      {/* Blog List */}
      <div className="w-full border-t border-b border-gray-100 divide-y divide-gray-100 mb-2">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.href || '#'}
            className="group flex items-center gap-6 sm:gap-12  transition-colors text-left"
          >
            {/* Left Box: Holds Date (Default) or Image (Hovered) */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-white flex items-center justify-center overflow-hidden">

              {/* Default Date View */}
              <div className="flex flex-col items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
                <span className="text-3xl sm:text-4xl font-extrabold text-black leading-none tracking-tight">
                  {post.day}
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-gray-300 tracking-widest uppercase mt-1">
                  {post.month}
                </span>
              </div>

              {/* Hover Image View */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

            </div>

            {/* Post Title */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-black transition-colors">
              {post.title}
            </h3>
          </a>
        ))}
      </div>

      {/* Outline Action Button */}
      <Link
        // onClick={onSeeAllClick}
        href="/blogs"
        className="px-8 cursor-pointer py-3.5 border border-black text-xs font-semibold tracking-[0.2em] text-black uppercase hover:bg-black hover:text-white transition-colors duration-200"
      >
        SEE ALL POSTS
      </Link>

    </section>
  );
};

export default LatestFromBlog;
