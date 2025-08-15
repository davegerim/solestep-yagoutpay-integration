import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { XCircle, AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const PaymentFailure: React.FC = () => {
  console.log("PaymentFailure component rendering...");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const errorMessage =
    searchParams.get("error_message") ||
    "Payment was not completed successfully.";

  console.log("PaymentFailure - Final values:", { errorMessage });

  // Debug logging
  React.useEffect(() => {
    console.log("PaymentFailure Debug:", {
      errorMessage: searchParams.get("error_message"),
      allSessionStorage: Object.keys(sessionStorage),
    });
  }, []); // Empty dependency array to run only once

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Failure Icon */}
          <div className="mb-8">
            <XCircle className="h-20 w-20 text-red-500 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-red-600 mb-2">
              Payment Failed
            </h1>
            <p className="text-lg text-muted-foreground">
              We couldn't process your payment. Please try again or contact
              support.
            </p>
          </div>

          {/* Error Details Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-red-600">Payment Details</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-muted-foreground">
                    Attempted on {new Date().toLocaleDateString()}
                  </p>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                    <div className="text-left">
                      <h3 className="font-semibold text-red-800 mb-1">
                        Error Details
                      </h3>
                      <p className="text-sm text-red-700">{errorMessage}</p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-6">
                  <div className="text-center">
                    <RefreshCw className="h-8 w-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold mb-1">Try Again</h3>
                    <p className="text-sm text-muted-foreground">
                      You can attempt the payment again with the same or
                      different payment method.
                    </p>
                  </div>

                  <div className="text-center">
                    <AlertTriangle className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <h3 className="font-semibold mb-1">Contact Support</h3>
                    <p className="text-sm text-muted-foreground">
                      If the problem persists, our support team is here to help
                      you.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Common Issues */}
          <div className="space-y-4 mb-8">
            <h3 className="text-xl font-semibold">Common Issues & Solutions</h3>
            <div className="grid gap-3 text-left max-w-md mx-auto">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <p className="text-sm">Insufficient funds in your account</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <p className="text-sm">
                  Incorrect card details or expired card
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <p className="text-sm">Network connectivity issues</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <p className="text-sm">Bank declined the transaction</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              onClick={() => navigate("/checkout")}
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button onClick={() => navigate("/")} variant="outline" size="lg">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </div>

          {/* Help Section */}
          <div className="p-6 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Need Help?</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Our support team is available 24/7 to assist you with any payment
              issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button variant="outline" size="sm">
                Contact Support
              </Button>
              <Button variant="outline" size="sm">
                Payment FAQ
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;
