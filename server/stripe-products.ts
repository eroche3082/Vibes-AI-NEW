
import Stripe from "stripe";
import crypto from "crypto";

export interface PlanDefinition {
  name: string;
  displayName: string;
  amount: number; // in cents
  interval: "month" | "year";
  features: string[];
  popular?: boolean;
}

export const VIBRA_AI_PLANS: PlanDefinition[] = [
  {
    name: "free",
    displayName: "Free",
    amount: 0,
    interval: "month",
    features: [
      "Basic AI Chat",
      "Festival Discovery",
      "Limited Outfit Recommendations",
      "Community Access"
    ]
  },
  {
    name: "basic",
    displayName: "Basic",
    amount: 1900, // $19.00
    interval: "month",
    features: [
      "Everything in Free",
      "Unlimited AI Chat",
      "Advanced Outfit Generation",
      "Weather Recommendations",
      "Priority Support"
    ]
  },
  {
    name: "pro",
    displayName: "Pro",
    amount: 4900, // $49.00
    interval: "month",
    popular: true,
    features: [
      "Everything in Basic",
      "VIP Festival Access",
      "Personal AI Stylist",
      "Exclusive Events",
      "Early Access Features",
      "Custom Merchandise"
    ]
  },
  {
    name: "elite",
    displayName: "Elite",
    amount: 9900, // $99.00
    interval: "month",
    features: [
      "Everything in Pro",
      "White-Glove Concierge",
      "Backstage Access",
      "Private Events",
      "Custom AI Training",
      "Dedicated Account Manager"
    ]
  }
];

export class StripeProductManager {
  private stripe: Stripe;

  constructor(secretKey: string) {
    if (!secretKey || !secretKey.startsWith('sk_live_')) {
      throw new Error('LIVE secret key required (must start with sk_live_)');
    }
    this.stripe = new Stripe(secretKey, { apiVersion: "2023-10-16" });
  }

  async ensureProduct(plan: PlanDefinition): Promise<Stripe.Product> {
    const productName = `Vibra AI — ${plan.displayName} Subscription`;
    
    // Search for existing product
    try {
      const search = await this.stripe.products.search({ 
        query: `name:"${productName}" AND active:'true'` 
      });
      
      if (search.data[0]) {
        return search.data[0];
      }
    } catch (error) {
      console.warn('Product search failed, creating new:', error);
    }

    // Create new product
    return this.stripe.products.create({
      name: productName,
      description: `${plan.displayName} plan for Vibra AI festival platform. Features: ${plan.features.join(', ')}`,
      active: true,
      metadata: {
        plan_name: plan.name,
        app: "VIBRA_AI",
        features: JSON.stringify(plan.features)
      }
    }, { 
      idempotencyKey: `prod_vibra_${plan.name}_${crypto.randomUUID()}` 
    });
  }

  async ensurePrice(product: Stripe.Product, plan: PlanDefinition): Promise<Stripe.Price> {
    // Search for existing price
    const prices = await this.stripe.prices.list({ 
      product: product.id, 
      active: true, 
      limit: 100 
    });
    
    const existing = prices.data.find(p => 
      p.unit_amount === plan.amount && 
      p.recurring?.interval === plan.interval
    );
    
    if (existing) {
      return existing;
    }

    // Create new price
    const priceData: Stripe.PriceCreateParams = {
      product: product.id,
      currency: "usd",
      unit_amount: plan.amount,
      metadata: {
        plan_name: plan.name,
        app: "VIBRA_AI"
      }
    };

    if (plan.amount > 0) {
      priceData.recurring = { interval: plan.interval };
    }

    return this.stripe.prices.create(priceData, { 
      idempotencyKey: `price_vibra_${plan.name}_${crypto.randomUUID()}` 
    });
  }

  async ensurePaymentLink(
    price: Stripe.Price, 
    plan: PlanDefinition,
    successUrl: string,
    cancelUrl: string
  ): Promise<Stripe.PaymentLink | null> {
    // Skip payment link for free plan
    if (plan.amount === 0) {
      return null;
    }

    // Check for existing payment link
    const links = await this.stripe.paymentLinks.list({ limit: 100 });
    const existing = links.data.find(l => 
      l.line_items?.some(li => (li.price as any)?.id === price.id)
    );
    
    if (existing) {
      return existing;
    }

    // Create new payment link
    return this.stripe.paymentLinks.create({
      line_items: [{ price: price.id, quantity: 1 }],
      after_completion: { 
        type: "redirect", 
        redirect: { url: successUrl } 
      },
      automatic_tax: { enabled: true },
      billing_address_collection: "required",
      metadata: {
        plan_name: plan.name,
        app: "VIBRA_AI"
      }
    }, { 
      idempotencyKey: `plink_vibra_${plan.name}_${crypto.randomUUID()}` 
    });
  }

  async setupAllPlans(): Promise<{
    success: boolean;
    plans: Array<{
      plan: PlanDefinition;
      product: Stripe.Product;
      price: Stripe.Price;
      paymentLink: Stripe.PaymentLink | null;
    }>;
    errors: string[];
  }> {
    const results = [];
    const errors = [];
    
    const baseUrl = process.env.CLIENT_URL || 'https://vibra-ai.replit.app';
    const successUrl = `${baseUrl}/subscription/success`;
    const cancelUrl = `${baseUrl}/subscription/cancel`;

    for (const plan of VIBRA_AI_PLANS) {
      try {
        console.log(`Setting up plan: ${plan.name}`);
        
        const product = await this.ensureProduct(plan);
        const price = await this.ensurePrice(product, plan);
        const paymentLink = await this.ensurePaymentLink(price, plan, successUrl, cancelUrl);

        results.push({
          plan,
          product,
          price,
          paymentLink
        });

        console.log(`✅ ${plan.name}: product=${product.id}, price=${price.id}, link=${paymentLink?.url || 'N/A'}`);
      } catch (error) {
        const errorMessage = `Failed to setup ${plan.name}: ${error instanceof Error ? error.message : String(error)}`;
        errors.push(errorMessage);
        console.error(`❌ ${errorMessage}`);
      }
    }

    return {
      success: errors.length === 0,
      plans: results,
      errors
    };
  }
}
