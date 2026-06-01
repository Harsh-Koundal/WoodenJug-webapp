import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Download, Printer } from "lucide-react";
import axios from "axios";
import html2pdf from "html2pdf.js";

const OrderInvoicePage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [exporting, setExporting] = useState(false);


  useEffect(() => {
    if (!orderId) return;

    let intervalId;

    const fetchOrder = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/api/orders/${orderId}`
        );

        if (!res) throw new Error("Order not found");

        setOrder(res.data.order);

        if (res.data.order.status === "paid" && intervalId) {
          clearInterval(intervalId);
        }
      } catch (err) {
        setError(err.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();

    intervalId = setInterval(fetchOrder, 3000);

    return () => clearInterval(intervalId);
  }, [orderId]);




  const downloadPDF = () => {
  try {
    const invoice = document.getElementById("invoice"); 
    if (!invoice) return;

    invoice.classList.add("pdf-export");

    const options = {
      margin: 0.5,
      filename: `Invoice-${order.orderNumber}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      },
      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait",
      },
    };
    setExporting(true);

    html2pdf()
      .set(options)
      .from(invoice)
      .save()
      .finally(() => {
        invoice.classList.remove("pdf-export");
        setExporting(false);
      });

  } catch (err) {
    console.error("Failed to download PDF", err);
    alert("Failed to generate PDF. Please try again.");
  }
};


  const handlePrint = () => {
    try {
      window.print();
    } catch (err) {
      console.error("Print failed", err);
      alert("Failed to print. Please try again.");
    }
  };


  const handleConfirmPayment = async () => {
    try {
      setProcessing(true);

      const res = await axios.post(
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/api/payment/create-checkout-session`,
        {
          order,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.data?.url) {
        alert("Payment session creation failed");
        return;
      }

      window.location.href = res.data.url;

    } catch (err) {
      console.error(err);
      alert("Payment failed");
    } finally {
      setProcessing(false);
    }
  };




  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-charcoal">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-wjgold/30 border-t-wjgold rounded-full animate-spin mx-auto mb-4"></div>
          <p className="tracking-widest text-wjgold text-sm">LOADING INVOICE…</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="h-screen flex items-center justify-center bg-charcoal">
        <div className="text-center px-4">
          <p className="text-red-400 tracking-widest mb-4">{error || "ORDER NOT FOUND"}</p>
          <Link to="/" className="text-wjgold hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const orderDate = new Date(order.createdAt);
  const subtotal = order.subtotal || 0;
  const discountAmount = order.discount ? (subtotal * order.discount) / 100 : 0;
  const tax = order.tax || 0;
  const total = order.total || subtotal - discountAmount + tax;

  return (
    <div className="bg-charcoal text-white min-h-screen mt-16 lg:mt-36">
      {/* Toolbar */}
      <div className="fixed w-full left-0 top-18 z-50 bg-charcoal/95 backdrop-blur border-b border-wjgold/20">
        <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center print:hidden">
          <div>
            <h1 className="text-xl md:text-2xl tracking-widest uppercase font-light">
              Invoice
            </h1>
            <p className="text-sm text-textlight/60">
              Order #{order.orderNumber}
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={handlePrint}
              disabled={order.status !== "paid"}
              className="flex items-center gap-2 px-4 py-2 bg-wjgold/20 border border-wjgold text-wjgold text-sm font-semibold rounded-lg hover:bg-wjgold/30 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={downloadPDF}
              disabled={exporting ||order.status !== "paid"}
              className="flex items-center gap-2 px-4 py-2 bg-wjgold text-midnight text-sm font-semibold rounded-lg hover:bg-wjgold/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Invoice Content */}
      <div className="container mx-auto px-4 md:px-6 py-12 max-w-4xl">
        <div
          id="invoice"
          className="invoice-content bg-charcoal/50 border border-wjgold/20 rounded-lg p-8 md:p-12">
          {/* Header */}
          <div className="grid grid-cols-2 gap-8 mb-12 pb-12 border-b border-wjgold/20">
            {/* Company Info */}
            <div>
              <h2 className="text-2xl tracking-widest uppercase font-light text-wjgold mb-4">
                Wooden Jug
              </h2>
              <p className="text-sm text-textlight/60">
                Professional Cleaning & Utility Products
                <br />
                Email: support@woodenjug.com
                <br />
                Phone: +1 (555) 123-4567
              </p>
            </div>

            {/* Invoice Info */}
            <div className="text-right space-y-2">
              <p className="text-sm">
                <span className="text-textlight/60">Invoice Number:</span>
                <br />
                <span className="text-lg font-semibold text-wjgold">#{order.orderNumber}</span>
              </p>
              <p className="text-sm">
                <span className="text-textlight/60">Order Date:</span>
                <br />
                <span className="font-semibold">{orderDate.toLocaleDateString()}</span>
              </p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="grid grid-cols-2 gap-8 mb-12 pb-12 border-b border-wjgold/20">
            {/* Billing */}
            <div>
              <p className="text-xs uppercase tracking-widest text-textlight/60 mb-3 font-semibold">
                Bill To
              </p>
              <p className="font-semibold text-lg mb-2">{order.customer?.name}</p>
              <p className="text-sm text-textlight/60">
                {order.customer?.email}
                <br />
                {order.customer?.phone}
                <br />
                <br />
                {order.billing?.street}
                <br />
                {order.billing?.city}, {order.billing?.state} {order.billing?.zipCode}
                <br />
                {order.billing?.country}
              </p>
            </div>

            {/* Shipping */}
            <div>
              <p className="text-xs uppercase tracking-widest text-textlight/60 mb-3 font-semibold">
                Ship To
              </p>
              <p className="font-semibold text-lg mb-2">{order.shipping?.name || order.customer?.name}</p>
              <p className="text-sm text-textlight/60">
                {order.shipping?.street}
                <br />
                {order.shipping?.city}, {order.shipping?.state} {order.shipping?.zipCode}
                <br />
                {order.shipping?.country}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-wjgold/30">
                  <th className="text-left py-3 px-2 text-textlight/60 font-semibold">Item</th>
                  <th className="text-center py-3 px-2 text-textlight/60 font-semibold">Qty</th>
                  <th className="text-right py-3 px-2 text-textlight/60 font-semibold">Unit Price</th>
                  <th className="text-right py-3 px-2 text-textlight/60 font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {order.items?.map((item, idx) => (
                  <tr key={idx} className="border-b border-wjgold/10 hover:bg-wjgold/5">
                    <td className="py-4 px-2">
                      <p className="font-semibold">{item.name}</p>
                      {item.option && (
                        <p className="text-xs text-textlight/50 mt-1">Option: {item.option}</p>
                      )}
                    </td>
                    <td className="py-4 px-2 text-center">{item.quantity}</td>
                    <td className="py-4 px-2 text-right">${item.price.toFixed(2)}</td>
                    <td className="py-4 px-2 text-right font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Notes */}
            <div>
              {order.notes && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-textlight/60 mb-3 font-semibold">
                    Order Notes
                  </p>
                  <p className="text-sm text-textlight/70 bg-charcoal/50 p-3 rounded border border-wjgold/10">
                    {order.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-textlight/60">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              {order.discount > 0 && (
                <div className="flex justify-between text-sm text-wjgold">
                  <span>Discount ({order.discount}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-textlight/60">Tax ({(order.taxRate || 0.1) * 100}%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              {order.shippingCost && (
                <div className="flex justify-between text-sm">
                  <span className="text-textlight/60">Shipping</span>
                  <span>${order.shippingCost.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-lg pt-3 border-t border-wjgold/20">
                <span className="font-semibold tracking-wide">Total Due</span>
                <span className="text-2xl text-wjgold font-bold">
                  ${total.toFixed(2)}
                </span>
              </div>

              {order.paidAmount && (
                <div className="flex justify-between text-sm pt-3 border-t border-wjgold/20">
                  <span className="text-textlight/60">Paid Amount</span>
                  <span className="text-green-400">${order.paidAmount.toFixed(2)}</span>
                </div>
              )}

              {/* Payment actions */}
              <div className="mt-6 flex gap-3 justify-end print:hidden">
                <button
                  onClick={handleConfirmPayment}
                  disabled={processing || order?.status === "paid"}
                  className={`px-5 py-2 rounded-lg font-semibold transition-colors ${processing
                    ? "bg-gray-600 text-white cursor-wait"
                    : order?.status === "paid"
                      ? "bg-green-600 text-white cursor-not-allowed"
                      : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                >
                  {processing
                    ? "Processing..."
                    : order?.status === "paid"
                      ? "Payment Confirmed"
                      : "Confirm Payment"}
                </button>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-wjgold/20 text-center text-xs text-textlight/50">
            <p>Thank you for your business!</p>
            <p className="mt-2">
              If you have any questions about this invoice, please contact us at support@woodenjug.com
            </p>
            <div className="mt-6 flex gap-4 justify-center">
              <Link to="/" className="text-wjgold hover:underline text-sm">Home</Link>
              <Link to="/my-cart" className="text-wjgold hover:underline text-sm">Cart</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
      @media print {
      body {
      background: white !important;
      color: black !important;
    }
      .bg-charcoal {
      background: white !important;
    }
      .text-white {
      color: black !important;
    }
      .text-wjgold {
       color: #d4af37 !important;
    }
      .border-wjgold\/20 {
       border-color: #d4af37 !important;
    }
      .bg-charcoal\/50 {
      background: white !important;
    }
  }
           /* PDF / Print specific styling */
  #invoice.pdf-export {
    background: white !important;
    color: #111 !important;
  }

  #invoice.pdf-export * {
    background: transparent !important;
    color: #111 !important;
    border-color: #e5e5e5 !important;
  }

  #invoice.pdf-export .text-wjgold {
    color: #b8962e !important;
  }

  #invoice.pdf-export table th,
  #invoice.pdf-export table td {
    color: #111 !important;
  }
      `}</style>
    </div>
  );
};

export default OrderInvoicePage;