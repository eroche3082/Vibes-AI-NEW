import { apiRequest } from "./queryClient";

/**
 * Create a payment intent with Stripe
 * @param amount Amount to charge (in dollars)
 * @param userId User ID making the payment
 * @param metadata Additional information about what is being purchased
 * @returns Payment intent client secret
 */
export async function createPaymentIntent(
  amount: number, 
  userId: number,
  metadata: Record<string, any> = {}
): Promise<{ clientSecret: string; paymentId: number }> {
  try {
    const response = await apiRequest("POST", "/api/create-payment-intent", {
      amount,
      userId,
      metadata
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to create payment intent");
    }

    return await response.json();
  } catch (error) {
    console.error("Error creating payment intent:", error);
    throw error;
  }
}

/**
 * Confirm a payment was successful
 * @param paymentIntentId The Stripe payment intent ID
 * @param userId User ID who made the payment
 * @returns Confirmation response
 */
export async function confirmPayment(
  paymentIntentId: string,
  userId: number
): Promise<{ success: boolean; payment: any }> {
  try {
    const response = await apiRequest("POST", "/api/confirm-payment", {
      paymentIntentId,
      userId
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to confirm payment");
    }

    return await response.json();
  } catch (error) {
    console.error("Error confirming payment:", error);
    throw error;
  }
}

/**
 * Get a list of available products
 * @returns List of products
 */
export async function getProducts(): Promise<any[]> {
  try {
    const response = await apiRequest("GET", "/api/products");

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch products");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

/**
 * Get product details by ID
 * @param productId Product ID to retrieve
 * @returns Product details
 */
export async function getProductById(productId: number): Promise<any> {
  try {
    const response = await apiRequest("GET", `/api/products/${productId}`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch product");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

/**
 * Get user payment history
 * @param userId User ID to fetch payment history for
 * @returns List of payments
 */
export async function getUserPayments(userId: number): Promise<any[]> {
  try {
    const response = await apiRequest("GET", `/api/users/${userId}/payments`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch payment history");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching payment history:", error);
    throw error;
  }
}