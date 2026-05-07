import React from "react";

const Hero = () => {
  return (
    <section className="w-full overflow-hidden bg-white">
      <img
        src="/hero.avif"
        alt="Software driver learning banner"
        className="w-full h-auto block"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        draggable="false"
      />
    </section>
  );
};

export default Hero;