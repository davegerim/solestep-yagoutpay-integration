import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const TestOrder: React.FC = () => {
  const navigate = useNavigate();
  const [orderNumber, setOrderNumber] = useState("");

  const handleSetOrderNumber = () => {
    if (orderNumber.trim()) {
      sessionStorage.setItem("currentOrderNumber", orderNumber.trim());
      console.log("TestOrder - Order number set:", {
        orderNumber: orderNumber.trim(),
        sessionStorageKeys: Object.keys(sessionStorage),
        currentOrderNumber: sessionStorage.getItem("currentOrderNumber"),
      });
      alert(
        `Order number "${orderNumber.trim()}" has been set in sessionStorage!`
      );
    }
  };

  const handleTestFailurePage = () => {
    navigate("/payment-failure?error_message=Test%20error%20message");
  };

  const handleClearOrderNumber = () => {
    sessionStorage.removeItem("currentOrderNumber");
    console.log("TestOrder - Order number cleared");
    alert("Order number cleared from sessionStorage!");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Test Order Number Storage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="orderNumber">Order Number</Label>
            <Input
              id="orderNumber"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="Enter order number (e.g., ORDER-123456)"
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSetOrderNumber} className="flex-1">
              Set Order Number
            </Button>
            <Button
              onClick={handleClearOrderNumber}
              variant="outline"
              className="flex-1"
            >
              Clear
            </Button>
          </div>

          <Button
            onClick={handleTestFailurePage}
            className="w-full"
            variant="destructive"
          >
            Test Failure Page
          </Button>

          <div className="text-sm text-muted-foreground">
            <p>
              Current sessionStorage keys:{" "}
              {Object.keys(sessionStorage).join(", ") || "None"}
            </p>
            <p>
              Current order number:{" "}
              {sessionStorage.getItem("currentOrderNumber") || "None"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TestOrder;
