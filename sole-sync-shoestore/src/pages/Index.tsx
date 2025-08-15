import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";

const Index = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Get URL parameters directly from window.location to avoid React Router issues
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get("success");
    const failure = urlParams.get("failure");
    
    // Get all possible parameters that YagoutPay might send
    const agRef = urlParams.get("agRef") || urlParams.get("agref") || urlParams.get("ref");
    const orderNo = urlParams.get("order_no") || urlParams.get("orderNo") || urlParams.get("order");
    const amount = urlParams.get("amount") || urlParams.get("amt");
    const errorMessage = urlParams.get("error_message") || urlParams.get("error") || urlParams.get("message");

    console.log("Payment redirect check:", { 
      success, 
      failure, 
      agRef, 
      orderNo, 
      amount, 
      errorMessage,
      allParams: Object.fromEntries(urlParams.entries())
    });

    if (success === "true") {
      console.log("Payment success detected, redirecting...");
      // Use hash routing format for HashRouter
      const params = new URLSearchParams();
      if (orderNo) params.set("order_no", orderNo);
      if (agRef) params.set("agRef", agRef);
      if (amount) params.set("amount", amount);
      
      // If no parameters were found, use defaults
      if (!orderNo) params.set("order_no", `ORDER-${Date.now()}`);
      if (!agRef) params.set("agRef", `REF-${Date.now()}`);
      if (!amount) params.set("amount", "1.00");
      
      window.location.href = `/#/order-success?${params.toString()}`;
    } else if (failure === "true") {
      console.log("Payment failure detected, redirecting...");
      // Use hash routing format for HashRouter
      const params = new URLSearchParams();
      if (orderNo) params.set("order_no", orderNo);
      if (errorMessage) params.set("error_message", errorMessage);
      
      // If no parameters were found, use defaults
      if (!orderNo) params.set("order_no", "N/A");
      if (!errorMessage) params.set("error_message", "Payment was not completed successfully.");
      
      window.location.href = `/#/payment-failure?${params.toString()}`;
    }
  }, []); // Empty dependency array to run only once

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
