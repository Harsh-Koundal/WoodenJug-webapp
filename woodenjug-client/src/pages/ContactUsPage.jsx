import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  AlertCircle,
  Building2,
  MessageSquare
} from "lucide-react";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
    inquiryType: "general"
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      const baseUrl = import.meta.env.VITE_REACT_APP_BACKEND_BASEURL;
      const response = await axios.post(`${baseUrl}/api/contact`, formData);
      
      if (response.status === 200) {
        setStatus({ loading: false, success: true, error: null });
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          subject: "",
          message: "",
          inquiryType: "general"
        });

        // Hide success message after 5 seconds
        setTimeout(() => {
          setStatus({ loading: false, success: false, error: null });
        }, 5000);
      }
    } catch (err) {
      setStatus({ 
        loading: false, 
        success: false, 
        error: err.response?.data?.message || "Failed to send message. Please try again." 
      });
    }
  };

  const inquiryTypes = [
    { value: "general", label: "General Inquiry" },
    { value: "wholesale", label: "Wholesale / B2B" },
    { value: "custom", label: "Custom Fabrication" },
    { value: "support", label: "Product Support" },
    { value: "partnership", label: "Partnership Opportunity" }
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+1 (555) 123-4567", "Mon-Fri, 9AM-6PM PST"],
      link: "tel:+15551234567"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["info@woodenjug.com", "Response within 24 hours"],
      link: "mailto:info@woodenjug.com"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: ["123 Industrial Blvd", "San Francisco, CA 94103"],
      link: "https://maps.google.com"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM"],
      link: null
    }
  ];

  return (
    <div className="bg-[#0a0a0a] text-white font-sans antialiased">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden max-w-8xl">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
          <div 
            className="absolute inset-0 opacity-10" 
            style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(212, 175, 55, 0.1) 2px,
                rgba(212, 175, 55, 0.1) 4px
              )`
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 min-w-4xl">
          <span className="inline-block mb-4 text-[10px] tracking-[0.35em] uppercase text-amber-400"
          style={{ color: "#C5A059" }}>
            Get in Touch
          </span>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
            Let's Build <span className="gold-gradient-text italic font-light">Something Together</span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-300 min-w-2xl mx-auto leading-relaxed">
            Whether you're a professional buyer, architect, or have a custom project in mind, 
            our team is here to help you find the perfect solution.
          </p>
        </div>

        {/* Decorative Line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-b from-amber-500 to-transparent" 
        style={{ color: "#C5A059" }}/>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="py-20  mx-auto px-6 ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {contactInfo.map((item, index) => (
            <div 
              key={index}
              className="bg-zinc-950 border border-zinc-800 p-8 hover:border-amber-200 transition-all duration-300 group"
            style={{ color: "#C5A059" }}>
              <div className=" mb-4 transition-transform duration-300"
              style={{ color: "#C5A059" }}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 tracking-wide">{item.title}</h3>
              {item.details.map((detail, idx) => (
                <p 
                  key={idx}
                  className={`text-sm ${idx === 0 ? 'text-white mb-1' : 'text-gray-500'}`}
                >
                  {detail}
                </p>
              ))}
              {item.link && (
                <a 
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-xs text-amber-500 hover:text-amber-400 tracking-wider font-semibold"
                  style={{ color: "#C5A059" }}
                >
                  {item.title === "Phone" ? "CALL NOW" : item.title === "Email" ? "SEND EMAIL" : "VIEW MAP"} →
                </a>
              )}
            </div>
          ))}
        </div>

        {/* MAIN CONTACT FORM SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* LEFT SIDEBAR */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Professional <span className="gold-gradient-text">Inquiries</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                We specialize in serving healthcare facilities, hospitality groups, and 
                commercial property managers who demand reliable, professional-grade equipment.
              </p>
            </div>

            {/* INQUIRY TYPES */}
            <div className="bg-zinc-950 border border-zinc-800 p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-amber-500" 
                style={{ color: "#C5A059" }}/>
                What We Can Help With
              </h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1"style={{ color: "#C5A059" }}>•</span>
                  <span>Bulk orders and wholesale pricing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1"style={{ color: "#C5A059" }}>•</span>
                  <span>Custom fabrication and engineering</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1"style={{ color: "#C5A059" }}>•</span>
                  <span>Product specifications and documentation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1"style={{ color: "#C5A059" }}>•</span>
                  <span>Partnership and distribution opportunities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1"style={{ color: "#C5A059" }}>•</span>
                  <span>Technical support and warranty claims</span>
                </li>
              </ul>
            </div>

            {/* WHOLESALE INFO */}
            <div className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/30 p-6">
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="w-5 h-5 text-amber-500"style={{ color: "#C5A059" }} />
                <h3 className="text-lg font-bold">Wholesale Program</h3>
              </div>
              <p className="text-sm text-gray-300 mb-4">
                Interested in becoming a distributor or placing bulk orders?
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="lg:col-span-3">
            <div className="bg-zinc-950 border border-zinc-800 p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Success Message */}
                {status.success && (
                  <div className="bg-green-500/10 border border-green-500 p-4 rounded flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-green-500">Message Sent Successfully!</p>
                      <p className="text-sm text-gray-300">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {status.error && (
                  <div className="bg-red-500/10 border border-red-500 p-4 rounded flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-500">Error</p>
                      <p className="text-sm text-gray-300">{status.error}</p>
                    </div>
                  </div>
                )}

                {/* Inquiry Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2 tracking-wide">
                    INQUIRY TYPE <span style={{ color: "#C5A059" }}>*</span>
                  </label>
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-zinc-700 px-4 py-3 focus:border-amber-200 focus:outline-none transition-colors"
                    style={{ color: "#C5A059" }}
                  >
                    {inquiryTypes.map(type => (
                      <option key={type.value} value={type.value} style={{ color: "#C5A059" }}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wide">
                      FULL NAME <span className="text-amber-200" style={{ color: "#C5A059" }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className="w-full bg-black border border-zinc-700 px-4 py-3 text-white placeholder-gray-600 focus:border-amber-200 focus:outline-none transition-colors"
                      style={{ color: "#C5A059" }}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wide">
                      EMAIL <span className="text-amber-200" style={{ color: "#C5A059" }}>*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="w-full bg-black border border-zinc-700 px-4 py-3 text-white placeholder-gray-600 focus:border-amber-200 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Phone & Company Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wide">
                      PHONE NUMBER
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full bg-black border border-zinc-700 px-4 py-3 text-white placeholder-gray-600 focus:border-amber-200 focus:outline-none transition-colors"
                      style={{ color: "#C5A059" }}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wide">
                      COMPANY / ORGANIZATION
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company Name"
                      className="w-full bg-black border border-zinc-700 px-4 py-3 text-white placeholder-gray-600 focus:border-amber-200 focus:outline-none transition-colors"
                      style={{ color: "#C5A059" }}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold mb-2 tracking-wide">
                    SUBJECT <span className="text-amber-200" style={{ color: "#C5A059" }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="How can we help you?"
                    className="w-full bg-black border border-zinc-700 px-4 py-3 text-white placeholder-gray-600 focus:border-amber-200 focus:outline-none transition-colors"
                    style={{ color: "#C5A059" }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold mb-2 tracking-wide">
                    MESSAGE <span className="text-amber-200" style={{ color: "#C5A059" }}>*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us about your project or inquiry..."
                    className="w-full bg-black border border-zinc-700 px-4 py-3 text-white placeholder-gray-600 focus:border-amber-200 focus:outline-none transition-colors resize-none"
                    style={{ color: "#C5A059" }}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full bg-black font-bold py-4 px-8 tracking-widest transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"style={{ color: "#C5A059" }}
                >
                  {status.loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      SENDING...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      SEND MESSAGE
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* CSS for gold gradient text */}
      <style jsx>{`
        .gold-gradient-text {
          background: linear-gradient(135deg, #d4af37 0%, #f4e5b8 50%, #d4af37 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </div>
  );
};

export default Contact;