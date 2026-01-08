import React, { useEffect, useRef } from "react";
import "./Hero.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=6000",
          scrub: true,
          pin: true,
        },
      });
      tl.fromTo(
        ".house",
        { scale: 1, y: 0, opacity: 1, transformOrigin: "50% 75%" },
        {
          scale: 1.8,
          y: 100,
          opacity: 0,
          duration: 2,
          ease: "power2.inOut",
        }
      );
      tl.to(
        ".house-text",
        { opacity: 0, duration: 1, ease: "power2.out" },
        "<"
      );

    
      tl.fromTo(
        ".unfurnished",
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "power2.out" },
        "<"
      );

    
      tl.fromTo(
        ".unfurnished-text",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" },
        "<"
      ).to(".unfurnished-text", { opacity: 0 }, "+=0.5");

     
      tl.fromTo(
        ".furnished",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 2, ease: "none" }
      );

     
      tl.fromTo(
        ".furnished-text",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" },
        "<"
      ).to(".furnished-text", { opacity: 0 }, "+=0.5");

     
      tl.fromTo(
        ".beam",
        { opacity: 0, scale: 1 },
        { opacity: 1, scale: 1.1, duration: 1.5, ease: "power2.out" },
        "+=0.5"
      );

     
      tl.fromTo(
        ".beam-text",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" },
        "<"
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="hero">
    <img src="/images/i.png" className="layer house" alt="House" />
      <h2 className="text house-text">Let's design your place!</h2>
       <img src="/images/h.png" className="layer unfurnished" alt="Unfurnished" />
<img src="/images/b.png" className="layer furnished" alt="Furnished" />
<img src="/images/beam.png" className="layer beam" alt="Beam" />
      <h2 className="text beam-text">Let's Bring your vision to life!</h2>
    </section>
  );
};

export default Hero;
