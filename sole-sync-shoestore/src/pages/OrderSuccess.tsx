import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle, Package, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const OrderSuccess: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Get transaction details from YagoutPay response
  const orderNumber =
    searchParams.get("order_no") ||
    `ORDER-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const transactionId = searchParams.get("agRef") || "N/A";
  const amount = searchParams.get("amount") || "N/A";
  const date = new Date().toLocaleDateString();

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <CheckCircle className="h-20 w-20 text-success mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-primary mb-2">
              Order Confirmed!
            </h1>
            <p className="text-lg text-muted-foreground">
              Thank you for your purchase. Your order has been successfully
              placed.
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="text-center">
                  <h2 className="text-xl font-semibold mb-2">
                    Order #{orderNumber}
                  </h2>
                  <p className="text-muted-foreground">
                    Order placed on {date}
                  </p>
                </div>

                {/* Transaction Details */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-800 mb-2">
                    Transaction Details
                  </h3>
                  <div className="text-sm text-green-700 space-y-1">
                    <p>
                      <strong>Transaction ID:</strong> {transactionId}
                    </p>
                    <p>
                      <strong>Amount:</strong> {amount}
                    </p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <span className="text-green-600">✓ Successful</span>
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-6">
                  <div className="text-center">
                    <Mail className="h-8 w-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold mb-1">Confirmation Email</h3>
                    <p className="text-sm text-muted-foreground">
                      A confirmation email has been sent to your email address
                      with order details.
                    </p>
                  </div>

                  <div className="text-center">
                    <Package className="h-8 w-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold mb-1">Shipping & Delivery</h3>
                    <p className="text-sm text-muted-foreground">
                      Your order will be processed and shipped within 1-2
                      business days.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">What's Next?</h3>
            <div className="grid gap-3 text-left max-w-md mx-auto">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p className="text-sm">We'll prepare your order for shipping</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p className="text-sm">
                  You'll receive a tracking number via email
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p className="text-sm">
                  Your shoes will arrive at your doorstep
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button onClick={() => navigate("/")} variant="outline" size="lg">
              Continue Shopping
            </Button>
            <Button
              onClick={() => navigate("/account/orders")}
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              Track Your Order
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Help Section */}
          <div className="mt-12 p-6 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Need Help?</h4>
            <p className="text-sm text-muted-foreground mb-4">
              If you have any questions about your order, don't hesitate to
              contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button variant="outline" size="sm">
                Contact Support
              </Button>
              <Button variant="outline" size="sm">
                FAQ
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
