import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { XCircle, RefreshCw, HelpCircle, ArrowLeft, CreditCard, Shield, AlertTriangle } from "lucide-react";

const PaymentFailedPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isRetrying, setIsRetrying] = useState(false);

  // Get payment details from URL params
  const orderId = searchParams.get("orderId") || searchParams.get("order_id");
  const errorCode = searchParams.get("errorCode") || searchParams.get("error_code");
  const errorMessage = searchParams.get("message") || searchParams.get("error_message");
  const amount = searchParams.get("amount");

  // Get user-friendly error message
  const getErrorDetails = () => {
    const errorMap = {
      "INSUFFICIENT_FUNDS": {
        title: "Insufficient Funds",
        description: "Your payment method doesn't have enough funds to complete this transaction.",
        suggestion: "Please try a different payment method or add funds to your account."
      },
      "CARD_DECLINED": {
        title: "Card Declined",
        description: "Your card was declined by your bank.",
        suggestion: "Please contact your bank or try a different payment method."
      },
      "EXPIRED_CARD": {
        title: "Card Expired",
        description: "The payment card has expired.",
        suggestion: "Please update your card information or use a different payment method."
      },
      "INVALID_CVV": {
        title: "Invalid Security Code",
        description: "The CVV/security code you entered is incorrect.",
        suggestion: "Please check your card and try again."
      },
      "NETWORK_ERROR": {
        title: "Network Connection Error",
        description: "There was a problem connecting to the payment processor.",
        suggestion: "Please check your internet connection and try again."
      },
      "TIMEOUT": {
        title: "Payment Timeout",
        description: "The payment request took too long to process.",
        suggestion: "Please try again. If the problem persists, contact support."
      },
      "3DS_FAILED": {
        title: "Authentication Failed",
        description: "3D Secure authentication was not completed.",
        suggestion: "Please complete the authentication process or contact your bank."
      },
      "DEFAULT": {
        title: "Payment Failed",
        description: errorMessage || "We couldn't process your payment at this time.",
        suggestion: "Please try again or contact our support team for assistance."
      }
    };

    return errorMap[errorCode] || errorMap["DEFAULT"];
  };

  const errorDetails = getErrorDetails();

  const handleRetryPayment = () => {
    setIsRetrying(true);
    // In production, this would redirect to payment gateway
    setTimeout(() => {
      navigate(`/checkout/${orderId}`);
    }, 1000);
  };

  const handleBackToCart = () => {
    navigate("/cart");
  };

  const handleContactSupport = () => {
    navigate("/support", { 
      state: { 
        orderId, 
        errorCode, 
        errorMessage 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-charcoal via-charcoal to-midnight flex items-center justify-center px-4 py-12 relative overflow-hidden mt-14">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-red-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl w-full">
        {/* Failed Card */}
        <div className="bg-charcoal/80 backdrop-blur-xl border border-red-500/30 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with Icon */}
          <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 p-8 text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-red-500 rounded-full mb-6 animate-shake">
              <XCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-wide">
              Payment Failed
            </h1>
            <p className="text-lg text-textlight/80">
              {errorDetails.title}
            </p>
          </div>

          {/* Error Details */}
          <div className="p-8 space-y-6">
            {/* Error Information */}
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-white font-semibold mb-2">
                    {errorDetails.description}
                  </p>
                  <p className="text-textlight/70 text-sm">
                    {errorDetails.suggestion}
                  </p>
                </div>
              </div>
            </div>

            {/* Transaction Info */}
            {(orderId || amount || errorCode) && (
              <div className="bg-charcoal/50 border border-wjgold/20 rounded-lg p-6 space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-wjgold/10">
                  <span className="text-textlight/60 text-sm uppercase tracking-wider">Transaction Details</span>
                  <span className="text-red-400 text-xs font-semibold px-3 py-1 bg-red-500/20 rounded-full">
                    Failed
                  </span>
                </div>

                {orderId && (
                  <div className="flex justify-between items-center">
                    <span className="text-textlight/70">Order Number</span>
                    <span className="text-wjgold font-semibold">#{orderId}</span>
                  </div>
                )}

                {amount && (
                  <div className="flex justify-between items-center">
                    <span className="text-textlight/70">Amount</span>
                    <span className="text-white font-bold">${amount}</span>
                  </div>
                )}

                {errorCode && (
                  <div className="flex justify-between items-center">
                    <span className="text-textlight/70">Error Code</span>
                    <span className="text-red-400 font-mono text-sm">{errorCode}</span>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <span className="text-textlight/70">Attempt Time</span>
                  <span className="text-white text-sm">{new Date().toLocaleString()}</span>
                </div>
              </div>
            )}

            {/* Common Issues */}
            <div className="bg-charcoal/50 border border-wjgold/20 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-wjgold mb-4 flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Common Issues & Solutions
              </h3>
              <ul className="space-y-3 text-sm text-textlight/80">
                <li className="flex items-start gap-3">
                  <CreditCard className="w-4 h-4 text-wjgold mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Check your card details:</strong> Ensure card number, expiry date, and CVV are correct
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-wjgold mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Verify with your bank:</strong> Some banks block online transactions for security
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <RefreshCw className="w-4 h-4 text-wjgold mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Check available balance:</strong> Ensure sufficient funds are available
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-wjgold mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Try a different payment method:</strong> Use another card or payment option
                  </div>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <button
                onClick={handleRetryPayment}
                disabled={isRetrying}
                className={`flex items-center justify-center gap-2 px-6 py-3 bg-wjgold text-midnight rounded-lg transition-all duration-300 font-bold shadow-lg shadow-wjgold/20 ${
                  isRetrying 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:bg-wjgold/90'
                }`}
              >
                <RefreshCw className={`w-5 h-5 ${isRetrying ? 'animate-spin' : ''}`} />
                {isRetrying ? 'Redirecting...' : 'Try Again'}
              </button>

              <button
                onClick={handleContactSupport}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-charcoal border-2 border-wjgold/30 text-wjgold rounded-lg hover:bg-wjgold/10 transition-all duration-300 font-semibold"
              >
                <HelpCircle className="w-5 h-5" />
                Contact Support
              </button>
            </div>

            {/* Alternative Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleBackToCart}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-textlight/70 hover:text-wjgold transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Cart
              </button>

              <Link
                to="/payment-methods"
                className="flex-1 text-center px-4 py-2 text-textlight/70 hover:text-wjgold transition-colors text-sm"
              >
                Change Payment Method
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 text-center space-y-4">
          <div className="bg-charcoal/50 border border-wjgold/20 rounded-lg p-4">
            <p className="text-textlight/80 text-sm mb-2">
              <strong className="text-white">Don't worry!</strong> Your order is still saved in your cart.
            </p>
            <p className="text-textlight/60 text-xs">
              No charges have been made to your account.
            </p>
          </div>

          <p className="text-textlight/60 text-sm">
            Need immediate assistance?{" "}
            <a href="mailto:support@woodenjug.com" className="text-wjgold hover:underline">
              support@woodenjug.com
            </a>
            {" or call "}
            <a href="tel:+15551234567" className="text-wjgold hover:underline">
              +1 (555) 123-4567
            </a>
          </p>

          <div className="flex justify-center gap-6 text-sm">
            <Link to="/" className="text-textlight/70 hover:text-wjgold transition-colors">
              Home
            </Link>
            <Link to="/faq" className="text-textlight/70 hover:text-wjgold transition-colors">
              FAQ
            </Link>
            <Link to="/support" className="text-textlight/70 hover:text-wjgold transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translateX(-5px);
          }
          20%, 40%, 60%, 80% {
            transform: translateX(5px);
          }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default PaymentFailedPage;