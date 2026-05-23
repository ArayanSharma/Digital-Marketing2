import { useState } from "react";

const cards = [
  {
    id: 1,
    title: "Branding",
    bg: "#F5A623",
    tall: false,
    icon: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <radialGradient id="bg1" cx="50%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#3b1f6e" />
            <stop offset="100%" stopColor="#1a0a3d" />
          </radialGradient>
        </defs>

        <rect width="120" height="120" fill="url(#bg1)" rx="10" />

        {[60, 48, 36, 24].map((r, i) => (
          <circle
            key={i}
            cx="60"
            cy="80"
            r={r}
            fill="none"
            stroke={`rgba(255,255,255,${0.08 + i * 0.04})`}
            strokeWidth="2"
          />
        ))}

        <circle cx="38" cy="60" r="6" fill="#FF6B6B" />
        <circle cx="82" cy="55" r="5" fill="#FFD700" />
        <circle cx="55" cy="45" r="4" fill="#4FC3F7" />

        <rect x="50" y="20" width="20" height="12" rx="3" fill="#FF5252" />

        <text
          x="60"
          y="30"
          textAnchor="middle"
          fill="white"
          fontSize="8"
          fontWeight="bold"
        >
          GO
        </text>
      </svg>
    ),
  },

  {
    id: 2,
    title: "Digital Marketing",
    bg: "#26C6DA",
    tall: true,
    icon: (
      <svg viewBox="0 0 120 140" className="w-full h-full">
        <rect width="120" height="140" fill="#26C6DA" rx="10" />

        <rect
          x="20"
          y="30"
          width="75"
          height="55"
          rx="4"
          fill="white"
          opacity="0.9"
        />

        <circle
          cx="35"
          cy="100"
          r="18"
          fill="#FFD54F"
          opacity="0.9"
        />

        <text
          x="35"
          y="104"
          textAnchor="middle"
          fill="white"
          fontSize="10"
          fontWeight="bold"
        >
          $
        </text>

        <line
          x1="80"
          y1="40"
          x2="100"
          y2="25"
          stroke="white"
          strokeWidth="2"
          opacity="0.6"
        />

        <polygon
          points="100,20 108,28 96,30"
          fill="#FFD54F"
        />
      </svg>
    ),
  },

  {
    id: 3,
    title: "Mobile Marketing",
    bg: "#212121",
    tall: false,
    icon: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <rect width="120" height="120" fill="#1a1a1a" rx="10" />

        <rect
          x="45"
          y="15"
          width="35"
          height="60"
          rx="5"
          fill="#333"
        />

        <rect
          x="48"
          y="20"
          width="29"
          height="45"
          rx="2"
          fill="#555"
        />

        <circle
          cx="90"
          cy="75"
          r="12"
          fill="#FF5252"
          opacity="0.8"
        />

        <text
          x="90"
          y="79"
          textAnchor="middle"
          fill="white"
          fontSize="8"
          fontWeight="bold"
        >
          ▶
        </text>
      </svg>
    ),
  },

  {
    id: 4,
    title: "Online Marketing",
    bg: "#5C9CE6",
    tall: false,
    icon: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <rect width="120" height="120" fill="#5C9CE6" rx="10" />

        <circle
          cx="60"
          cy="58"
          r="32"
          fill="white"
          opacity="0.15"
        />

        <rect
          x="42"
          y="28"
          width="22"
          height="16"
          rx="2"
          fill="#FF5252"
        />

        <text
          x="53"
          y="39"
          textAnchor="middle"
          fill="white"
          fontSize="8"
          fontWeight="bold"
        >
          YT
        </text>
      </svg>
    ),
  },

  {
    id: 5,
    title: "Search Engine Marketing",
    bg: "#7B9ED9",
    tall: false,
    icon: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <rect width="120" height="120" fill="#7B9ED9" rx="10" />

        <circle
          cx="42"
          cy="68"
          r="16"
          fill="#FFD54F"
          opacity="0.85"
        />

        <text
          x="42"
          y="73"
          textAnchor="middle"
          fill="#333"
          fontSize="12"
          fontWeight="bold"
        >
          $
        </text>
      </svg>
    ),
  },

  {
    id: 6,
    title: "Paid Marketing",
    bg: "#F06292",
    tall: true,
    icon: (
      <svg viewBox="0 0 120 160" className="w-full h-full">
        <rect width="120" height="160" fill="#F06292" rx="10" />

        <rect
          x="48"
          y="80"
          width="25"
          height="50"
          rx="3"
          fill="#1877F2"
        />

        <circle
          cx="60"
          cy="40"
          r="12"
          fill="#FFCCBC"
        />

        <circle
          cx="30"
          cy="90"
          r="12"
          fill="white"
          opacity="0.25"
        />
      </svg>
    ),
  },

  {
    id: 7,
    title: "SEO Optimization",
    bg: "#BA68C8",
    tall: false,
    icon: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <rect width="120" height="120" fill="#BA68C8" rx="10" />

        <circle
          cx="60"
          cy="40"
          r="18"
          fill="none"
          stroke="white"
          strokeWidth="2"
          opacity="0.6"
        />

        <text
          x="60"
          y="43"
          textAnchor="middle"
          fill="white"
          fontSize="10"
          fontWeight="bold"
        >
          ↑
        </text>
      </svg>
    ),
  },

  {
    id: 8,
    title: "Social Media Marketing",
    bg: "#FFA726",
    tall: false,
    icon: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <rect width="120" height="120" fill="#FFA726" rx="10" />

        <text
          x="60"
          y="75"
          textAnchor="middle"
          fill="#E65100"
          fontSize="52"
          fontWeight="black"
          opacity="0.9"
        >
          1K
        </text>
      </svg>
    ),
  },
];

export default function OurSpeciality() {

  const [hovered, setHovered] = useState(null);

  const columns = [
    [cards[0], cards[4]],
    [cards[1], cards[5]],
    [cards[2], cards[6]],
    [cards[3], cards[7]],
  ];

  const offsets = [
    "mt-12",
    "",
    "mt-12",
    "",
  ];

  return (
    <section className="
      relative
      overflow-hidden
      bg-[#f4f7fb]
      py-24
      px-5
    ">

      {/* Background Glow */}
      <div className="
        absolute
        top-0
        left-0
        w-72
        h-72
        bg-yellow-300/20
        rounded-full
        blur-3xl
      "></div>

      <div className="
        absolute
        bottom-0
        right-0
        w-80
        h-80
        bg-pink-300/20
        rounded-full
        blur-3xl
      "></div>

      {/* Heading */}
      <div className="
        relative
        z-10
        text-center
        mb-20
      ">

      

        <h2 className="
          text-4xl
          md:text-6xl
          font-black
          text-gray-900
          leading-tight
        ">
         Our Speciality
        </h2>

        

      </div>

      {/* Cards */}
      <div className="
        relative
        z-10
        max-w-7xl
        mx-auto
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-6
      ">

        {columns.map((col, ci) => (

          <div
            key={ci}
            className={`
              flex
              flex-col
              gap-6
              ${offsets[ci]}
            `}
          >

            {col.map((card, index) => {

              const isHovered =
                hovered === card.id;

              return (

                <div
                  key={card.id}
                  onMouseEnter={() =>
                    setHovered(card.id)
                  }
                  onMouseLeave={() =>
                    setHovered(null)
                  }
                  className="
                    relative
                    rounded-[30px]
                    overflow-hidden
                    group
                    cursor-pointer
                    transition-all
                    duration-500
                  "
                  style={{
                    background: card.bg,

                    height: card.tall
                      ? "320px"
                      : "240px",

                    transform: isHovered
                      ? "translateY(-14px) scale(1.03)"
                      : "translateY(0px)",

                    boxShadow: isHovered
                      ? "0 30px 60px rgba(0,0,0,0.25)"
                      : "0 12px 25px rgba(0,0,0,0.12)",

                    animation: `fadeUp 0.7s ease forwards`,
                    animationDelay: `${index * 0.2}s`,
                  }}
                >

                  {/* Shine */}
                  <div className="
                    absolute
                    top-0
                    left-[-120%]
                    w-full
                    h-full
                    bg-gradient-to-r
                    from-transparent
                    via-white/25
                    to-transparent
                    skew-x-12
                    group-hover:left-[120%]
                    transition-all
                    duration-1000
                  "></div>

                  {/* Glow */}
                  <div className="
                    absolute
                    inset-0
                    opacity-0
                    group-hover:opacity-100
                    bg-gradient-to-br
                    from-white/20
                    to-transparent
                    transition-all
                    duration-700
                  "></div>

                  {/* Floating Bubble */}
                  <div className="
                    absolute
                    top-4
                    right-4
                    w-3
                    h-3
                    bg-white/50
                    rounded-full
                    animate-ping
                  "></div>

                  {/* SVG */}
                  <div className="
                    relative
                    z-10
                    w-full
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                    style={{
                      height: card.tall
                        ? "250px"
                        : "180px",
                    }}
                  >
                    {card.icon}
                  </div>

                  {/* Bottom Overlay */}
                  <div className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    z-20
                    px-5
                    py-5
                    backdrop-blur-md
                    bg-black/20
                    group-hover:bg-black/35
                    transition-all
                    duration-300
                  ">

                    <h3 className="
                      text-white
                      text-lg
                      font-extrabold
                      tracking-wide
                      drop-shadow-lg
                    ">
                      {card.title}
                    </h3>

                  </div>

                </div>

              );
            })}
          </div>
        ))}

      </div>

      {/* Animation */}
      <style>
        {`

          @keyframes fadeUp {

            0% {
              opacity: 0;
              transform: translateY(40px);
            }

            100% {
              opacity: 1;
              transform: translateY(0px);
            }

          }

        `}
      </style>

    </section>
  );
}