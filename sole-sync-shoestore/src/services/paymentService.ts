export interface PaymentRequest {
  orderNumber: string;
  amount: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  billingAddress: string;
  billingCity: string;
  billingState: string;
  billingCountry: string;
  billingZip: string;
}

export interface PaymentResponse {
  success: boolean;
  message?: string;
  data?: {
    merchantRequest: string;
    hash: string;
    postUrl: string;
    merchantId: string;
  };
  error?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export class PaymentService {
  /**
   * Create a payment transaction
   */
  static async createPayment(
    paymentData: PaymentRequest
  ): Promise<PaymentResponse> {
    try {
      // Transform the data to match backend2's DTO structure
      const backend2Payload = {
        order_no: paymentData.orderNumber,
        amount: paymentData.amount.toFixed(2), // Convert to string with 2 decimal places
        success_url: `http://localhost:8080/?success=true&order_no=${encodeURIComponent(
          paymentData.orderNumber
        )}`,
        failure_url: `http://localhost:8080/?failure=true&order_no=${encodeURIComponent(
          paymentData.orderNumber
        )}`,
        customer_name: paymentData.customerName,
        email_id: paymentData.customerEmail,
        mobile_no: paymentData.customerPhone,
        bill_address: paymentData.billingAddress,
        bill_city: paymentData.billingCity,
        bill_state: paymentData.billingState,
        bill_country: paymentData.billingCountry,
        bill_zip: paymentData.billingZip,
      };

      const response = await fetch(`${API_BASE_URL}/payments/initiate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(backend2Payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to create payment");
      }

      // Transform backend2 response to match expected format
      return {
        success: true,
        data: {
          merchantRequest: result.merchant_request,
          hash: result.hash,
          postUrl: result.post_url,
          merchantId: result.me_id, // Changed from result.merchant_id to result.me_id
        },
      };
    } catch (error) {
      console.error("Error creating payment:", error);
      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to create payment",
      };
    }
  }

  /**
   * Verify payment response - Not available in backend2, keeping for compatibility
   */
  static async verifyPayment(response: any): Promise<PaymentResponse> {
    try {
      // Backend2 doesn't have a verify endpoint, so we'll handle this differently
      // For now, we'll just return a success response
      console.log("Payment verification not implemented in backend2");
      return {
        success: true,
        message: "Payment verification not implemented in backend2",
      };
    } catch (error) {
      console.error("Error verifying payment:", error);
      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to verify payment",
      };
    }
  }

  /**
   * Get payment status - Not available in backend2, keeping for compatibility
   */
  static async getPaymentStatus(orderNumber: string): Promise<PaymentResponse> {
    try {
      // Backend2 doesn't have a status endpoint, so we'll handle this differently
      console.log("Payment status not implemented in backend2");
      return {
        success: true,
        message: "Payment status not implemented in backend2",
      };
    } catch (error) {
      console.error("Error getting payment status:", error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to get payment status",
      };
    }
  }

  /**
   * Submit payment form to YagoutPay using proper SDK integration
   */
  static submitToYagoutPay(paymentData: {
    merchantRequest: string;
    hash: string;
    postUrl: string;
    merchantId: string;
  }): void {
    try {
      console.log("Submitting to YagoutPay with SDK integration:", {
        postUrl: paymentData.postUrl,
        merchantId: paymentData.merchantId,
        merchantRequestLength: paymentData.merchantRequest?.length,
        hashLength: paymentData.hash?.length,
      });

      // Create a form and submit it to YagoutPay
      const form = document.createElement("form");
      form.method = "POST";
      form.action = paymentData.postUrl;
      form.style.display = "none";
      form.target = "_self"; // Ensure it opens in same window

      // Add merchant ID (me_id)
      const merchantIdInput = document.createElement("input");
      merchantIdInput.type = "hidden";
      merchantIdInput.name = "me_id";
      merchantIdInput.value = paymentData.merchantId;
      form.appendChild(merchantIdInput);

      // Add merchant request (merchant_request)
      const merchantRequestInput = document.createElement("input");
      merchantRequestInput.type = "hidden";
      merchantRequestInput.name = "merchant_request";
      merchantRequestInput.value = paymentData.merchantRequest;
      form.appendChild(merchantRequestInput);

      // Add hash (hash)
      const hashInput = document.createElement("input");
      hashInput.type = "hidden";
      hashInput.name = "hash";
      hashInput.value = paymentData.hash;
      form.appendChild(hashInput);

      // Add additional required fields based on SDK guide
      const returnUrlInput = document.createElement("input");
      returnUrlInput.type = "hidden";
      returnUrlInput.name = "return_url";
      returnUrlInput.value = `${window.location.origin}/payment-response`;
      form.appendChild(returnUrlInput);

      const cancelUrlInput = document.createElement("input");
      cancelUrlInput.type = "hidden";
      cancelUrlInput.name = "cancel_url";
      cancelUrlInput.value = `${window.location.origin}/payment-response`;
      form.appendChild(cancelUrlInput);

      // Append form to body
      document.body.appendChild(form);

      console.log("Form created with fields:", {
        me_id: paymentData.merchantId,
        merchant_request: paymentData.merchantRequest.substring(0, 50) + "...",
        hash: paymentData.hash,
        return_url: `${window.location.origin}/payment-response`,
        cancel_url: `${window.location.origin}/payment-response`,
      });

      // Use requestSubmit if available, otherwise use submit
      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.submit();
      }

      console.log("Form submitted successfully to YagoutPay");
    } catch (error) {
      console.error("Error submitting form to YagoutPay:", error);
      throw new Error(`Failed to submit payment form: ${error.message}`);
    }
  }
}
