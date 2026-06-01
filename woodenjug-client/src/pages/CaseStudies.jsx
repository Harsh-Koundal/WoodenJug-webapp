import React, { useState, useEffect } from 'react';
import { ArrowRight, Award, TrendingUp, Users, Building2, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CaseStudies = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const caseStudies = [
    {
      id: 1,
      title: "Metropolitan Hospital Group",
      category: "healthcare",
      image: "https://images.unsplash.com/photo-1576091160399-11f5ecd346ab?w=800&q=80",
      challenge: "Managing hygiene standards across 12 facilities",
      solution: "Implemented standardized Wooden Jug supply chain with weekly automated deliveries",
      results: {
        compliance: "100% infection control compliance",
        reduction: "40% reduction in supply management time",
        savings: "$180K annual savings",
        satisfaction: "4.9/5 staff satisfaction"
      },
      metric: "40%",
      metricLabel: "Time Savings",
      sector: "Healthcare",
      duration: "18 months",
      testimonial: "Wooden Jug transformed how we manage facility maintenance across our entire network.",
      author: "Dr. James Wilson",
      role: "Director of Operations"
    },
    {
      id: 2,
      title: "Luxury Hotel Chain",
      category: "hospitality",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      challenge: "Maintaining premium cleanliness standards with limited staff",
      solution: "Customized premium product bundle with staff training program",
      results: {
        compliance: "Achieved 5-star cleanliness ratings",
        reduction: "50% faster room turnover",
        savings: "$220K annual savings",
        satisfaction: "98% guest satisfaction increase"
      },
      metric: "50%",
      metricLabel: "Faster Turnover",
      sector: "Hospitality",
      duration: "12 months",
      testimonial: "The quality and consistency of Wooden Jug products exceeded our highest standards.",
      author: "Margaret Chen",
      role: "Director of Housekeeping"
    },
    {
      id: 3,
      title: "Tech Campus Facilities",
      category: "corporate",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      challenge: "Scaling cleaning operations for 50,000 sq ft expansion",
      solution: "Bulk supply agreement with predictive inventory management",
      results: {
        compliance: "Zero safety incidents",
        reduction: "35% operational cost reduction",
        savings: "$310K annual savings",
        satisfaction: "4.8/5 employee feedback"
      },
      metric: "35%",
      metricLabel: "Cost Reduction",
      sector: "Corporate",
      duration: "24 months",
      testimonial: "From order to delivery, Wooden Jug provides seamless service and exceptional products.",
      author: "Robert Martinez",
      role: "Facilities Manager"
    },
    {
      id: 4,
      title: "University Medical Center",
      category: "healthcare",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
      challenge: "Maintaining sterile environments across research labs",
      solution: "Specialized chemical supply with ISO-certified compliance tracking",
      results: {
        compliance: "100% ISO 13485 certification maintained",
        reduction: "45% waste reduction",
        savings: "$156K annual savings",
        satisfaction: "Zero compliance violations"
      },
      metric: "45%",
      metricLabel: "Waste Reduction",
      sector: "Healthcare",
      duration: "20 months",
      testimonial: "Wooden Jug's commitment to quality and compliance is unmatched in the industry.",
      author: "Dr. Sarah Anderson",
      role: "Lab Director"
    },
    {
      id: 5,
      title: "Industrial Warehouse Complex",
      category: "industrial",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      challenge: "Maintaining safety standards in high-volume operations",
      solution: "Heavy-duty industrial supply with on-site staff training",
      results: {
        compliance: "OSHA compliance score: 99.2%",
        reduction: "52% incident reduction",
        savings: "$425K annual savings",
        satisfaction: "4.9/5 safety ratings"
      },
      metric: "52%",
      metricLabel: "Incident Reduction",
      sector: "Industrial",
      duration: "14 months",
      testimonial: "Wooden Jug products are built for our demanding environment—they deliver every single day.",
      author: "Thomas Lee",
      role: "Safety Manager"
    },
    {
      id: 6,
      title: "International School Network",
      category: "education",
      image: "https://images.unsplash.com/photo-1427504494785-cdedca539a20?w=800&q=80",
      challenge: "Managing 15 schools with varying facility needs",
      solution: "Centralized procurement with customized supplies per location",
      results: {
        compliance: "100% health code compliance",
        reduction: "38% procurement time",
        savings: "$195K annual savings",
        satisfaction: "4.7/5 administrator feedback"
      },
      metric: "38%",
      metricLabel: "Time Savings",
      sector: "Education",
      duration: "16 months",
      testimonial: "Wooden Jug's scalable solutions work perfectly for our multi-facility operations.",
      author: "Lisa Thompson",
      role: "Operations Director"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Case Studies', count: caseStudies.length },
    { id: 'healthcare', label: 'Healthcare', count: caseStudies.filter(c => c.category === 'healthcare').length },
    { id: 'hospitality', label: 'Hospitality', count: caseStudies.filter(c => c.category === 'hospitality').length },
    { id: 'corporate', label: 'Corporate', count: caseStudies.filter(c => c.category === 'corporate').length },
    { id: 'industrial', label: 'Industrial', count: caseStudies.filter(c => c.category === 'industrial').length },
    { id: 'education', label: 'Education', count: caseStudies.filter(c => c.category === 'education').length },
  ];

  const filteredStudies = activeCategory === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeCategory);

  return (
    <div className="bg-[#0a0a0a] text-white font-sans antialiased">
      {/* HERO SECTION */}
      <section className="relative min-h-[70vh] w-full overflow-hidden flex items-center justify-center pt-24 pb-16">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <span className="inline-block mb-4 text-[10px] tracking-[0.35em] uppercase text-[#C5A059]">
            Success Stories
          </span>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-6">
            Client <span style={{ color: "#C5A059" }}>Excellence</span> in Action
          </h1>

          <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Discover how industry-leading organizations transform their facility operations with Wooden Jug's 
            premium products and dedicated support. Real results. Real impact. Real partnerships.
          </p>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-zinc-950 border-y border-zinc-900">
        <div className=" mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '150+', label: 'Active Partners' },
              { value: '42%', label: 'Avg. Cost Savings' },
              { value: '99.5%', label: 'Satisfaction Rate' },
              { value: '8.5M', label: 'Products Shipped' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#C5A059" }}>
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-gray-400 tracking-widest uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="py-12 bg-black border-b border-zinc-900">
        <div className=" mx-auto px-6">
          <div className="flex gap-3 md:gap-4 overflow-x-auto hide-scrollbar pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full whitespace-nowrap font-medium text-sm tracking-wide transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#C5A059] text-black'
                    : 'border border-zinc-700 text-gray-400 hover:border-[#C5A059] hover:text-[#C5A059]'
                }`}
              >
                {cat.label}
                <span className="ml-2 text-xs opacity-70">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES GRID */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className=" mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudies.map((study, index) => (
              <div
                key={study.id}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredCard(study.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 transition-all duration-500 group-hover:border-[#C5A059]/50">
                  {/* Image Container */}
                  <div className="relative h-96 overflow-hidden bg-zinc-950">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

                    {/* Metric Badge */}
                    <div className="absolute top-6 right-6 px-4 py-2 bg-[#C5A059] text-black rounded-lg font-bold text-lg">
                      {study.metric}
                    </div>

                    {/* Sector Badge */}
                    <div className="absolute top-6 left-6 px-4 py-2 bg-black/70 backdrop-blur-md rounded-lg border border-white/10">
                      <span className="text-xs font-medium text-[#C5A059] tracking-widest uppercase">
                        {study.sector}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 bg-zinc-900/50 backdrop-blur-sm border-t border-zinc-700">
                    <div className="mb-4">
                      <span className="text-xs text-[#C5A059] tracking-widest uppercase font-medium">
                        {study.metricLabel}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#C5A059] transition-colors duration-300">
                      {study.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                      {study.challenge}
                    </p>

                    {/* Results Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-zinc-700">
                      {Object.entries(study.results).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                            {key.replace(/([A-Z])/g, ' $1')}
                          </div>
                          <div className="text-sm text-[#C5A059] font-semibold">
                            {value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Testimonial */}
                    <div className="mb-6">
                      <p className="text-sm text-gray-300 italic mb-3">
                        "{study.testimonial}"
                      </p>
                      <div>
                        <div className="font-semibold text-white text-sm">{study.author}</div>
                        <div className="text-xs text-gray-500">{study.role}</div>
                      </div>
                    </div>

                    {/* CTA */}
                    <button className="w-full py-3 px-4 bg-[#C5A059]/10 hover:bg-[#C5A059] text-[#C5A059] hover:text-black border border-[#C5A059] rounded-lg font-semibold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                      Read Full Story
                      <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredStudies.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No case studies found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* KEY BENEFITS SECTION */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900">
        <div className=" mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="inline-block mb-4 text-[10px] tracking-[0.35em] uppercase text-[#C5A059]">
              Why Partners Choose Us
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Partnership <span style={{ color: "#C5A059" }}>Impact</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Wooden Jug delivers measurable value across every dimension of facility operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Operational Excellence",
                description: "Streamlined supply chains, predictive inventory, and zero-disruption delivery systems that keep your operations running smoothly."
              },
              {
                icon: Award,
                title: "Quality & Compliance",
                description: "ISO-certified products that exceed industry standards, ensuring your facility maintains the highest safety and quality benchmarks."
              },
              {
                icon: Users,
                title: "Dedicated Partnership",
                description: "Expert consultation, custom solutions, and responsive support teams that treat your success as our own mission."
              }
            ].map((benefit, i) => (
              <div
                key={i}
                className="p-8 border border-zinc-800 rounded-xl hover:border-[#C5A059]/50 transition-all duration-300 group"
              >
                <benefit.icon className="w-8 h-8 mb-6 text-[#C5A059] group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3 text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-black border-t border-zinc-900">
        <div className=" mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Transform Your <span style={{ color: "#C5A059" }}>Operations?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Join 150+ leading organizations that trust Wooden Jug for their facility maintenance needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/contact-us')}
              className="px-8 py-4 bg-[#C5A059] text-black font-semibold tracking-widest hover:bg-white transition-all duration-300"
            >
              GET IN TOUCH
            </button>
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-4 border border-[#C5A059] text-[#C5A059] font-semibold tracking-widest hover:bg-[#C5A059] hover:text-black transition-all duration-300"
            >
              EXPLORE PRODUCTS
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default CaseStudies;