import React, { useState } from "react";

const TradeApplicationPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    company: "",
    spend: "<$500",
    taxId: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-6 py-32 text-center max-w-2xl">
        <h2 className="font-headline text-4xl gold-gradient-text tracking-[0.2em] mb-8">
          APPLICATION RECEIVED
        </h2>

        <p className="text-textlight/70 text-lg leading-relaxed mb-12">
          Thank you for applying to the Wooden Jug Trade Program. Our concierge
          team is reviewing your property details. You will receive an approval
          notification within 24 hours.
        </p>

        <div className="bg-charcoal border border-wjgold/20 p-8 text-left space-y-4">
          <p className="text-wjgold text-xs font-bold tracking-widest uppercase">
            Next Steps:
          </p>
          <ul className="text-textlight/50 text-sm space-y-2">
            <li>• Verification of property address</li>
            <li>• Activation of Tiered Bulk Pricing (Up to 40% off)</li>
            <li>• Setup of Net-60 Payment Terms</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-24 lg:mt-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Left Info */}
        <div>
          <h1 className="font-headline text-5xl gold-gradient-text tracking-[0.2em] mb-10 leading-tight">
            APPLY FOR
            <br />
            TRADE STATUS.
          </h1>

          <p className="text-textlight/70 text-xl font-light leading-relaxed mb-12">
            Join the Wooden Jug procurement program. Unlock Net-60 terms,
            tax-exempt purchasing, and dedicated concierge support for your
            property.
          </p>

          <div className="space-y-10">
            <div className="flex gap-6 items-start">
              <div className="w-8 h-8 rounded-full border border-wjgold flex items-center justify-center text-wjgold text-xs font-bold">
                1
              </div>
              <div>
                <h4 className="text-wjgold text-xs tracking-widest font-bold mb-2 uppercase">
                  BULK PRICING
                </h4>
                <p className="text-textlight/50 text-sm">
                  Access wholesale rates on the Midnight Collection and
                  master-case consumables.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-8 h-8 rounded-full border border-wjgold flex items-center justify-center text-wjgold text-xs font-bold">
                2
              </div>
              <div>
                <h4 className="text-wjgold text-xs tracking-widest font-bold mb-2 uppercase">
                  LOGISTICS SUPPORT
                </h4>
                <p className="text-textlight/50 text-sm">
                  Dedicated freight coordination and white-glove delivery for
                  enterprise-scale orders.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-8 h-8 rounded-full border border-wjgold flex items-center justify-center text-wjgold text-xs font-bold">
                3
              </div>
              <div>
                <h4 className="text-wjgold text-xs tracking-widest font-bold mb-2 uppercase">
                  SAMPLES
                </h4>
                <p className="text-textlight/50 text-sm">
                  Complimentary sample packs of consumables for property trial.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-charcoal p-10 md:p-16 border border-wjgold/10">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="space-y-8">
              <input
                required
                type="text"
                placeholder="NAME & TITLE"
                className="w-full bg-transparent border-b border-wjgold/20 py-4 text-sm focus:border-wjgold focus:outline-none placeholder:text-textlight/20 text-textlight"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                required
                type="text"
                placeholder="PROPERTY / COMPANY NAME"
                className="w-full bg-transparent border-b border-wjgold/20 py-4 text-sm focus:border-wjgold focus:outline-none placeholder:text-textlight/20 text-textlight"
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
              />

              <div>
                <label className="text-[10px] uppercase tracking-widest text-textlight/40">
                  Estimated Monthly Spend
                </label>
                <select
                  className="w-full bg-midnight border border-wjgold/20 p-4 text-sm text-textlight focus:border-wjgold outline-none"
                  onChange={(e) =>
                    setFormData({ ...formData, spend: e.target.value })
                  }
                >
                  <option value="<$500">&lt;$500</option>
                  <option value="$1k-5k">$1k - $5k</option>
                  <option value="$5k+">$5k+</option>
                </select>
              </div>

              <input
                type="text"
                placeholder="TAX RESALE ID (OPTIONAL)"
                className="w-full bg-transparent border-b border-wjgold/20 py-4 text-sm focus:border-wjgold focus:outline-none placeholder:text-textlight/20 text-textlight"
                onChange={(e) =>
                  setFormData({ ...formData, taxId: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className="w-full bg-wjgold hover:bg-higold text-midnight font-bold tracking-[0.3em] py-5 uppercase transition-all transform hover:scale-[1.02]"
            >
              SUBMIT APPLICATION
            </button>

            <p className="text-[9px] text-textlight/30 text-center tracking-widest">
              BY SUBMITTING YOU AGREE TO OUR PROCUREMENT TERMS & TRADE CONDITIONS.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TradeApplicationPage;
