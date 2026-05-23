import bgImage from "../assets/a.png";

export default function HeroSection() {
  return (
    <section
        className="group relative w-full h-95 overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Animated Left Slice */}
      <div
          className="
            absolute -top-30 -left-100
            w-25 h-175
            bg-white/20
            rotate-35
            transition-all duration-1000 ease-in-out
            group-hover:left-[130%]
          "
      ></div>

      {/* Animated Right Slice */}
      <div
          className="
            absolute -top-30 -right-100
            w-25 h-175
            bg-white/20
            rotate-35
            transition-all duration-1000 ease-in-out
            group-hover:right-[130%]
          "
      ></div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        
      <div className="w-full max-w-300 px-10 flex items-center justify-center gap-8">
          
          {/* LEFT SIDE */}
          <div className="max-w-190 text-center">

            <h1 className="text-white font-extrabold leading-[1.15] text-[30px]">
              
              <span className="text-[#f4b63d]">
                Boost Your Brand Presence
              </span>{" "}
              
              with India’s Leading
              <br />
              
              Digital Marketing Company
            </h1>

            <p className="mt-5 text-white text-[15px] leading-loose max-w-182.5">
                We design solution to perform with Excellence and Technical
              Upgradation. Our Products and Digital marketing Services are
              laced with rich experience of our company which makes your
              projects failure proof.
            </p>
          </div>

          {/* BUTTON */}
         <div className="ml-2 -mt-5">
              <button className="bg-[#f4c247] hover:bg-yellow-400 text-black font-bold text-[16px] px-12 py-5 rounded-full transition-all duration-300">
              LET'S TALK
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}