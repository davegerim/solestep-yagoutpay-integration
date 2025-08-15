import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle, XCircle, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export const PaymentResponse: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [status, setStatus] = useState<
    "loading" | "success" | "failed" | "error"
  >("loading");
  const [message, setMessage] = useState("");
  const [transactionDetails, setTransactionDetails] = useState<any>({});

  useEffect(() => {
    const handlePaymentResponse = async () => {
      try {
        // Get response parameters from YagoutPay
        const agRef = searchParams.get("agRef");
        const orderNo =
          searchParams.get("order_no") ||
          sessionStorage.getItem("currentOrderNumber");
        const status = searchParams.get("status");
        const amount = searchParams.get("amount");
        const errorMessage = searchParams.get("error_message");
        const doneClicked = searchParams.get("done") === "true";

        console.log("Payment Response Parameters:", {
          agRef,
          orderNo,
          status,
          amount,
          errorMessage,
          doneClicked,
        });

        // Check if this is a success response (has agRef)
        if (agRef && orderNo) {
          if (doneClicked) {
            // User clicked DONE on YagoutPay success page
            setStatus("success");
            setMessage(
              "Payment completed successfully! Your order has been confirmed."
            );
            setTransactionDetails({
              orderNumber: orderNo,
              transactionId: agRef,
              amount: amount || "N/A",
              date: new Date().toLocaleString(),
            });

            toast({
              title: "Payment Successful!",
              description:
                "Your payment has been processed and your order is confirmed.",
            });

            // Clean up stored order number
            sessionStorage.removeItem("currentOrderNumber");
          } else {
            // User came from YagoutPay success page but hasn't clicked DONE yet
            // Redirect them back to YagoutPay success page with done=true parameter
            const currentUrl = new URL(window.location.href);
            currentUrl.searchParams.set("done", "true");
            window.location.href = currentUrl.toString();
            return;
          }
        } else if (errorMessage) {
          // This is a failure response
          setStatus("failed");
          setMessage("Payment was not completed successfully.");
          setTransactionDetails({
            orderNumber: orderNo || "N/A",
            errorMessage: errorMessage,
            date: new Date().toLocaleString(),
          });

          toast({
            title: "Payment Failed",
            description: errorMessage,
            variant: "destructive",
          });

          // Clean up stored order number
          sessionStorage.removeItem("currentOrderNumber");
        } else {
          // Unknown response
          setStatus("error");
          setMessage("Invalid payment response received.");
          toast({
            title: "Payment Error",
            description: "An error occurred while processing your payment.",
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Error handling payment response:", error);
        setStatus("error");
        setMessage("An error occurred while processing your payment response.");

        toast({
          title: "Payment Error",
          description: "An error occurred while processing your payment.",
          variant: "destructive",
        });
      }
    };

    handlePaymentResponse();
  }, [searchParams, toast]);

  const getStatusIcon = () => {
    switch (status) {
      case "loading":
        return <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />;
      case "success":
        return <CheckCircle className="h-12 w-12 text-green-500" />;
      case "failed":
        return <XCircle className="h-12 w-12 text-red-500" />;
      case "error":
        return <AlertCircle className="h-12 w-12 text-orange-500" />;
      default:
        return <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />;
    }
  };

  const getStatusTitle = () => {
    switch (status) {
      case "loading":
        return "Processing Payment...";
      case "success":
        return "Payment Successful!";
      case "failed":
        return "Payment Failed";
      case "error":
        return "Payment Error";
      default:
        return "Processing...";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "success":
        return "text-green-600";
      case "failed":
        return "text-red-600";
      case "error":
        return "text-orange-600";
      default:
        return "text-blue-600";
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">{getStatusIcon()}</div>
          <CardTitle className={getStatusColor()}>{getStatusTitle()}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-center text-muted-foreground">{message}</p>

          {/* Transaction Details */}
          {status === "success" && transactionDetails.orderNumber && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-800 mb-2">
                Transaction Details
              </h4>
              <div className="text-sm text-green-700 space-y-1">
                <p>
                  <strong>Order Number:</strong>{" "}
                  {transactionDetails.orderNumber}
                </p>
                <p>
                  <strong>Transaction ID:</strong>{" "}
                  {transactionDetails.transactionId}
                </p>
                <p>
                  <strong>Amount:</strong> {transactionDetails.amount}
                </p>
                <p>
                  <strong>Date:</strong> {transactionDetails.date}
                </p>
              </div>
            </div>
          )}

          {status === "failed" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-medium text-red-800 mb-2">Payment Details</h4>
              <div className="text-sm text-red-700 space-y-1">
                <p>
                  <strong>Order Number:</strong>{" "}
                  {transactionDetails.orderNumber}
                </p>
                <p>
                  <strong>Date:</strong> {transactionDetails.date}
                </p>
                <p>
                  <strong>Error:</strong> {transactionDetails.errorMessage}
                </p>
              </div>
            </div>
          )}

          {status === "success" && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-800 mb-2">What's Next?</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• You'll receive a confirmation email shortly</li>
                <li>• Your order will be processed within 24 hours</li>
                <li>• You can track your order status in your account</li>
              </ul>
            </div>
          )}

          {status === "failed" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-medium text-red-800 mb-2">Need Help?</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Check your payment method details</li>
                <li>• Ensure you have sufficient funds</li>
                <li>• Contact our support team for assistance</li>
              </ul>
            </div>
          )}

          <div className="flex flex-col space-y-3">
            <Button
              onClick={() => navigate("/")}
              className="w-full"
              variant={status === "success" ? "default" : "outline"}
            >
              Continue Shopping
            </Button>

            {status === "failed" && (
              <Button
                onClick={() => navigate("/checkout")}
                className="w-full"
                variant="outline"
              >
                Try Again
              </Button>
            )}
          </div>

          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              Transaction ID:{" "}
              {transactionDetails.transactionId ||
                transactionDetails.orderNumber ||
                "N/A"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentResponse;
