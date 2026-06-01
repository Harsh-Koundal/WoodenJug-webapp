import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0a0a0a] text-white font-sans antialiased">

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <video autoPlay loop muted playsInline className="w-full h-full object-cover scale-105">
            <source src="/video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl">
          <span className="inline-block mb-4 text-[10px] tracking-[0.35em] uppercase text-amber-400"
          style={{ color: "#C5A059" }}>
            About Wooden Jug
          </span>

          <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-6">
            Reliability, Craft & <span className="gold-gradient-text italic font-light">Professional Excellence</span>
          </h1>

          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Wooden Jug is a leading manufacturer of high-quality cleaning and utility products, engineered
            to deliver durability and performance across healthcare, hospitality, commercial spaces,
            and professional environments.
          </p>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="py-24  mx-auto px-6 max-w-7xl  leading-relaxed">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">Who We Are</h2>

        <p className="text-gray-300 text-lg mb-6">
          Wooden Jug Company stands at the forefront of professional utility solutions — crafting products
          where reliability meets thoughtful design. Despite the name, our brand symbolizes a fusion of
          **strength, practicality, and innovation** — elements that flow into every tool we build.
        </p>

        <p className="text-gray-400 mb-6">
          From mop carts to service trolleys, from maintenance tools to daily utility essentials, we provide
          a comprehensive product range designed to keep healthcare facilities, hotels, restaurants, and
          corporate spaces running efficiently. Each product reflects a commitment to **quality, longevity,
          and user-focused engineering**.
        </p>

        <p className="text-gray-400">
          More than a manufacturer — we are a productivity partner for businesses that demand the best.
          Our goal is to ensure seamless operations, reduce downtime, and elevate workplace efficiency.
        </p>
      </section>

      {/* MISSION SECTION */}
      <section className="py-20 bg-zinc-950 border-y border-zinc-800">
        <div className=" mx-auto px-6 max-w-4xl text-center">
          <span className="text-amber-500 tracking-[0.35em] text-xs font-bold uppercase"
          style={{ color: "#C5A059" }}>Our Mission</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Purpose Behind Our Craft</h2>
          
          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            To provide reliable, efficient, and innovative cleaning & utility solutions for professional spaces.
            Every product we deliver is built to maintain high performance standards — ensuring strength,
            durability, and operational convenience.
          </p>
        </div>
      </section>

      {/* BRAND VALUES */}
      <section className="py-24  mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {[
            { title: "Built to Last", desc: "Durable materials selected for long-term commercial use" },
            { title: "Effortless Functionality", desc: "User-centric products engineered for smooth operations" },
            { title: "Consistent Quality", desc: "Every unit undergoes strict quality & performance checks" },
            { title: "Professional Impact", desc: "Ideal for hospitals, hotels, institutions & industries" },
          ].map((item, i) => (
            <div key={i} className="space-y-3">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-[12px] tracking-wider text-amber-500 uppercase font-bold"
              style={{ color: "#C5A059" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 bg-black text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Explore Our Professional Range</h2>
        <p className="text-gray-400 mb-10 max-w-xl mx-auto">
          Browse our catalogue designed for businesses that prioritize efficiency and durability.
        </p>
        <button
          onClick={() => navigate("/products")}
          className="px-10 py-4 bg-amber-500 text-black font-semibold tracking-widest hover:bg-white transition-all duration-300 flex mx-auto items-center gap-2"
        >
          VIEW PRODUCTS <ArrowRight size={18} />
        </button>
      </section>

    </div>
  );
};

export default About;
