import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { CheckCircle, Download, Mail, Package, ArrowRight } from "lucide-react";
import {toast} from "react-toastify";

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [countdown, setCountdown] = useState(15);
  const [showConfetti, setShowConfetti] = useState(true);

  // Get payment details from URL params
  const orderId = searchParams.get("orderId") || searchParams.get("order_id");
  const paymentId = searchParams.get("paymentId") || searchParams.get("payment_id");
  const amount = searchParams.get("amount");
  const transactionId = searchParams.get("transactionId") || searchParams.get("transaction_id") || paymentId;

  useEffect(() => {
    // Countdown timer for auto-redirect
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate(`/order-invoice/${orderId}`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Hide confetti after 5 seconds
    const confettiTimer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(confettiTimer);
    };
  }, [navigate, orderId]);


  const shortenId = (id, start = 10, end = 6) => {
    if (!id) return "";
    return `${id.slice(0, start)}…${id.slice(-end)}`;
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-charcoal via-charcoal to-midnight flex items-center justify-center px-4 py-12 lg:py-24 relative overflow-hidden ">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-wjgold/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: ['#d4af37', '#10b981', '#3b82f6', '#ec4899'][Math.floor(Math.random() * 4)],
                  opacity: 0.8,
                }}
              ></div>
            </div>
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className="mt-20 relative z-10 max-w-2xl w-full">
        {/* Success Card */}
        <div className="bg-charcoal/80 backdrop-blur-xl border border-wjgold/30 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with Icon */}
          <div className="bg-gradient-to-r from-green-500/20 to-wjgold/20 p-8 text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-500 rounded-full mb-6 animate-bounce">
              <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-wide">
              Payment Successful!
            </h1>
            <p className="text-lg text-textlight/80">
              Your order has been confirmed and is being processed
            </p>
          </div>

          {/* Payment Details */}
          <div className="p-8 space-y-6">
            {/* Transaction Info */}
            <div className="bg-charcoal/50 border border-wjgold/20 rounded-lg p-6 space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-wjgold/10">
                <span className="text-textlight/60 text-sm uppercase tracking-wider">Transaction Details</span>
                <span className="text-green-400 text-xs font-semibold px-3 py-1 bg-green-500/20 rounded-full">
                  Completed
                </span>
              </div>

              <div className="space-y-3">
                {orderId && (
                  <div className="flex justify-between items-center">
                    <span className="text-textlight/70">Order Number</span>
                    <span className="text-wjgold font-semibold text-lg">#{orderId}</span>
                  </div>
                )}

                {transactionId && (
                  <div className="flex justify-between items-center">
                    <span className="text-textlight/70">Transaction ID</span>
                    <div className="flex items-center gap-3 max-w-[260px]">
                      <span
                        title={transactionId}
                        className="font-mono text-sm px-3 py-1 rounded-md bg-charcoal/80 border border-wjgold/20 text-wjgold truncate"
                      >
                        {shortenId(transactionId)}
                      </span>

                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(transactionId);
                          toast.success("Transaction ID copied!",{
                            icon:"📋",
                          })
                        }}
                        className="text-textlight/60 hover:text-wjgold transition"
                        title="Copy Transaction ID"
                      >
                        📋
                      </button>
                    </div>

                  </div>
                )}

                {amount && (
                  <div className="flex justify-between items-center pt-3 border-t border-wjgold/10">
                    <span className="text-textlight/70 text-lg">Amount Paid</span>
                    <span className="text-wjgold font-bold text-2xl">${amount}</span>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <span className="text-textlight/70">Payment Date</span>
                  <span className="text-white">{new Date().toLocaleDateString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-textlight/70">Payment Time</span>
                  <span className="text-white">{new Date().toLocaleTimeString()}</span>
                </div>
              </div>
            </div>

            {/* What's Next */}
            <div className="bg-gradient-to-r from-wjgold/10 to-green-500/10 border border-wjgold/20 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-wjgold mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                What's Next?
              </h3>
              <ul className="space-y-3 text-sm text-textlight/80">
                <li className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 text-wjgold mt-0.5 flex-shrink-0" />
                  <span>You'll receive a confirmation email shortly with your order details</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 text-wjgold mt-0.5 flex-shrink-0" />
                  <span>We'll notify you when your order is shipped with tracking information</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 text-wjgold mt-0.5 flex-shrink-0" />
                  <span>Expected delivery: 3-5 business days</span>
                </li>
              </ul>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link
                to="/products"
                className="flex-1 text-center px-6 py-3 bg-charcoal border-2 border-wjgold/30 text-wjgold rounded-lg hover:bg-wjgold/10 transition-all duration-300 font-semibold"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Auto Redirect Notice */}
            <div className="text-center pt-4 border-t border-wjgold/10">
              <p className="text-sm text-textlight/60">
                Redirecting to your invoice in{" "}
                <span className="text-wjgold font-bold text-lg">{countdown}</span> seconds...
              </p>
              <button
                onClick={() => navigate(`/order-invoice/${orderId}`)}
                className="text-wjgold hover:underline text-sm mt-2"
              >
                Go now
              </button>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 text-center space-y-4">
          <p className="text-textlight/60 text-sm">
            Need help? Contact us at{" "}
            <a href="mailto:support@woodenjug.com" className="text-wjgold hover:underline">
              support@woodenjug.com
            </a>
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <Link to="/" className="text-textlight/70 hover:text-wjgold transition-colors">
              Home
            </Link>
            <Link to="/orders" className="text-textlight/70 hover:text-wjgold transition-colors">
              My Orders
            </Link>
            <Link to="/support" className="text-textlight/70 hover:text-wjgold transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear forwards;
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default PaymentSuccessPage;