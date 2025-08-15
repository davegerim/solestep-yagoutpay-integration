import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, MapPin, User, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { PaymentService } from "@/services/paymentService";

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { state, clearCart } = useCart();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    customer_name: "",
    email_id: "",
    mobile_no: "",
    bill_address: "",
    bill_city: "",
    bill_state: "",
    bill_country: "",
    bill_zip: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Generate a unique order number
      const orderNumber = `ORDER-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)
        .toUpperCase()}`;

      // Store order number in sessionStorage for retrieval on payment response
      sessionStorage.setItem("currentOrderNumber", orderNumber);
      console.log("Checkout Debug - Order number stored:", {
        orderNumber,
        sessionStorageKeys: Object.keys(sessionStorage),
        currentOrderNumber: sessionStorage.getItem("currentOrderNumber"),
      });

      // Prepare payment data matching backend2 DTO structure exactly
      const paymentData = {
        orderNumber,
        amount: total,
        currency: "USD",
        customerName: formData.customer_name || "Customer",
        customerEmail: formData.email_id,
        customerPhone: formData.mobile_no,
        billingAddress: formData.bill_address || "Addis, Ethiopia",
        billingCity: formData.bill_city || "Addis Ababa",
        billingState: formData.bill_state || "Addis Ababa",
        billingCountry: formData.bill_country || "Ethiopia",
        billingZip: formData.bill_zip || "1000",
      };

      console.log("Creating payment with data:", paymentData);

      // Call the backend API to create payment
      const paymentResponse = await PaymentService.createPayment(paymentData);

      if (!paymentResponse.success) {
        throw new Error(paymentResponse.error || "Payment creation failed");
      }

      console.log("Payment created successfully:", paymentResponse);

      // Submit to YagoutPay
      PaymentService.submitToYagoutPay(paymentResponse.data);

      toast({
        title: "Payment Processing",
        description: "Redirecting to payment gateway...",
      });

      clearCart();
      navigate("/order-success");
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Failed",
        description:
          error instanceof Error
            ? error.message
            : "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const subtotal = state.total;
  const shipping = 0.5; // Fixed shipping cost of 0.5 birr
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6">
              Add some items to your cart before checking out.
            </p>
            <Button onClick={() => navigate("/")}>Continue Shopping</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-primary">Checkout</h1>
            <p className="text-muted-foreground">Complete your purchase</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Contact Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="customer_name">Full Name</Label>
                  <Input
                    id="customer_name"
                    name="customer_name"
                    type="text"
                    value={formData.customer_name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email_id">Email Address</Label>
                  <Input
                    id="email_id"
                    name="email_id"
                    type="email"
                    value={formData.email_id}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="mobile_no">Phone Number</Label>
                  <Input
                    id="mobile_no"
                    name="mobile_no"
                    type="tel"
                    value={formData.mobile_no}
                    onChange={handleInputChange}
                    placeholder="0985392862"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Billing Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Billing Address</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="bill_address">Address</Label>
                  <Input
                    id="bill_address"
                    name="bill_address"
                    type="text"
                    value={formData.bill_address}
                    onChange={handleInputChange}
                    placeholder="123 Main Street"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bill_city">City</Label>
                    <Input
                      id="bill_city"
                      name="bill_city"
                      type="text"
                      value={formData.bill_city}
                      onChange={handleInputChange}
                      placeholder="Addis Ababa"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="bill_state">State</Label>
                    <Input
                      id="bill_state"
                      name="bill_state"
                      type="text"
                      value={formData.bill_state}
                      onChange={handleInputChange}
                      placeholder="Addis Ababa"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bill_country">Country</Label>
                    <Input
                      id="bill_country"
                      name="bill_country"
                      type="text"
                      value={formData.bill_country}
                      onChange={handleInputChange}
                      placeholder="Ethiopia"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="bill_zip">ZIP Code</Label>
                    <Input
                      id="bill_zip"
                      name="bill_zip"
                      type="text"
                      value={formData.bill_zip}
                      onChange={handleInputChange}
                      placeholder="1000"
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="h-5 w-5" />
                  <span>Payment Method</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center p-8 border-2 border-dashed border-muted-foreground/25 rounded-lg">
                  <div className="text-center">
                    <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      YagoutPay integration will be added here
                    </p>
                    <p className="text-sm text-muted-foreground/60">
                      Secure payment processing
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-4">
                  {state.items.map((item, index) => (
                    <div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      className="flex space-x-4"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-medium text-sm">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {item.product.brand}
                        </p>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">
                            Size: {item.size}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {item.color}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </span>
                          <span className="font-medium">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Pricing Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Shipping Notice */}
                {shipping === 0 && (
                  <div className="bg-success/10 text-success p-3 rounded-md text-sm">
                    🎉 You qualify for free shipping!
                  </div>
                )}

                {/* Place Order Button */}
                <form onSubmit={handleSubmit}>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                    disabled={isProcessing}
                  >
                    {isProcessing
                      ? "Processing..."
                      : `Place Order - $${total.toFixed(2)}`}
                  </Button>
                </form>

                {/* Security Notice */}
                <p className="text-xs text-muted-foreground text-center">
                  🔒 Your payment information is secure and encrypted
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
