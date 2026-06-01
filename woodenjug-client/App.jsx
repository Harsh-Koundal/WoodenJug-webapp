import "./index.css";
import { Routes, Route } from "react-router-dom";

import Home from "./src/pages/Home";
import ProductPage from "./src/pages/ProductPage";
import CategoryPage from "./src/pages/CategoryPage";
import TradeApplicationPage from "./src/pages/TradeApplication";
import Header from "./src/components/Header";
import Footer from "./src/components/Footer";
import ScrollToTop from "./src/utils/ScrollToTop";
import CartPage from "./src/pages/CartPage";
import CheckoutPage from "./src/pages/CheckoutPage";
import OrderInvoicePage from "./src/components/OrderInvoce";
import PaymentSuccessPage from "./src/pages/PaymentSuccessPage";
import PaymentFailedPage from "./src/pages/PaymentFailedPage";
import Products from "./src/pages/Products";
import About from "./src/pages/AboutUsPage";
import Contact from "./src/pages/ContactUsPage";
import CaseStudies from "./src/pages/CaseStudies";
import ProductEnquiry from "./src/pages/ProductEnquiry";
import Facility from "./src/pages/Facility";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route
          path="/category/:category/:subCategory"
          element={<CategoryPage />}
        />
        <Route path="/trade-program" element={<TradeApplicationPage />} />
        <Route path="/my-cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-invoice/:orderId" element={<OrderInvoicePage />} />
        <Route path="/payment-success" element={<PaymentSuccessPage />} />
        <Route path="/payment-failed" element={<PaymentFailedPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/product-enquiry" element={<ProductEnquiry />} />
        <Route path="/facility/:facilitySlug" element={<Facility />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
