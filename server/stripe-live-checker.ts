
import Stripe from "stripe";
import crypto from "crypto";

export interface StripeHealthReport {
  app: string;
  account_id: string;
  products: Array<{name: string; id: string}>;
  prices: Array<{id: string; interval: string; amount: number}>;
  payment_links: Array<{plan: string; url: string}>;
  env: {secret_key: string; publishable_key: string};
  webhook: {planned_url: string; events: string[]};
}

export class StripeLiveChecker {
  private stripe: Stripe;
  private appName: string;

  constructor(secretKey: string, appName: string = "VIBRA_AI") {
    if (!secretKey || !secretKey.startsWith('sk_live_')) {
      throw new Error('LIVE secret key required (must start with sk_live_)');
    }
    
    this.stripe = new Stripe(secretKey, { apiVersion: "2023-10-16" });
    this.appName = appName;
  }

  async phase0EnvironmentInventory(): Promise<{
    present: boolean;
    secret_prefix: string;
    publishable_prefix: string;
    webhook_secret: boolean;
  }> {
    const secretKey = process.env.STRIPE_SECRET_KEY || '';
    const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY || '';
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

    return {
      present: !!secretKey && !!publishableKey,
      secret_prefix: secretKey.substring(0, 8) + '***',
      publishable_prefix: publishableKey.substring(0, 8) + '***',
      webhook_secret: !!webhookSecret
    };
  }

  async phase1ConnectivityCheck(): Promise<{
    account: any;
    products: any[];
    status: 'PASS' | 'FAIL';
    errors: string[];
  }> {
    const errors: string[] = [];
    
    try {
      // 1. Retrieve account
      const account = await this.stripe.accounts.retrieve();
      
      if (!account.charges_enabled) {
        errors.push('Account charges not enabled');
      }
      
      if (!account.details_submitted) {
        errors.push('Account details not submitted');
      }

      // 2. List existing products
      const products = await this.stripe.products.list({ limit: 3 });

      // 3. Assert LIVE mode
      if (!account.id.startsWith('acct_')) {
        errors.push('Invalid account ID format');
      }

      return {
        account,
        products: products.data,
        status: errors.length === 0 ? 'PASS' : 'FAIL',
        errors
      };
    } catch (error) {
      return {
        account: null,
        products: [],
        status: 'FAIL',
        errors: [error instanceof Error ? error.message : String(error)]
      };
    }
  }

  async ensureProduct(name: string): Promise<Stripe.Product> {
    try {
      const search = await this.stripe.products.search({ 
        query: `name:"${name}" AND active:'true'` 
      });
      
      if (search.data[0]) {
        return search.data[0];
      }
    } catch (error) {
      console.warn('Product search failed, creating new:', error);
    }

    return this.stripe.products.create(
      { name, active: true },
      { idempotencyKey: "prod_" + crypto.randomUUID() }
    );
  }

  async ensurePrice(
    productId: string, 
    unitAmount: number, 
    interval: "month" | "year"
  ): Promise<Stripe.Price> {
    const prices = await this.stripe.prices.list({ 
      product: productId, 
      active: true, 
      limit: 100 
    });
    
    const existing = prices.data.find(p => 
      p.unit_amount === unitAmount && 
      p.recurring?.interval === interval
    );
    
    if (existing) {
      return existing;
    }

    return this.stripe.prices.create({
      product: productId,
      currency: "usd",
      unit_amount: unitAmount,
      recurring: { interval }
    }, { idempotencyKey: "price_" + crypto.randomUUID() });
  }

  async ensurePaymentLink(
    priceId: string,
    successUrl: string,
    cancelUrl: string
  ): Promise<Stripe.PaymentLink> {
    // Check for existing payment link with same price
    const links = await this.stripe.paymentLinks.list({ limit: 100 });
    const existing = links.data.find(l => 
      l.line_items?.some(li => (li.price as any)?.id === priceId)
    );
    
    if (existing) {
      return existing;
    }

    return this.stripe.paymentLinks.create({
      line_items: [{ price: priceId, quantity: 1 }],
      after_completion: { 
        type: "redirect", 
        redirect: { url: successUrl } 
      },
      metadata: { app: this.appName }
    }, { idempotencyKey: "plink_" + crypto.randomUUID() });
  }

  async createSubscriptionPlans(
    plans: Array<{name: string; amount: number; interval: "month" | "year"}>,
    successUrl: string,
    cancelUrl: string
  ): Promise<Array<{plan: string; productId: string; priceId: string; paymentLink: string}>> {
    const results = [];

    for (const plan of plans) {
      const productName = `${this.appName} — ${plan.name.toUpperCase()} Subscription`;
      
      const product = await this.ensureProduct(productName);
      const price = await this.ensurePrice(product.id, plan.amount, plan.interval);
      const paymentLink = await this.ensurePaymentLink(price.id, successUrl, cancelUrl);

      results.push({
        plan: plan.name,
        productId: product.id,
        priceId: price.id,
        paymentLink: paymentLink.url
      });

      console.log(`[${plan.name}] product=${product.id} price=${price.id} link=${paymentLink.url}`);
    }

    return results;
  }

  async generateHealthReport(): Promise<StripeHealthReport> {
    const env = await this.phase0EnvironmentInventory();
    const connectivity = await this.phase1ConnectivityCheck();

    // Create sample subscription plans
    const plans = [
      { name: "basic", amount: 1900, interval: "month" as const },
      { name: "pro", amount: 4900, interval: "month" as const },
      { name: "elite", amount: 9900, interval: "month" as const }
    ];

    const successUrl = `${process.env.CLIENT_URL || 'https://vibra-ai.replit.app'}/subscription/success`;
    const cancelUrl = `${process.env.CLIENT_URL || 'https://vibra-ai.replit.app'}/subscription/cancel`;

    let subscriptionResults = [];
    try {
      subscriptionResults = await this.createSubscriptionPlans(plans, successUrl, cancelUrl);
    } catch (error) {
      console.error('Failed to create subscription plans:', error);
    }

    return {
      app: this.appName,
      account_id: connectivity.account?.id || 'UNKNOWN',
      products: subscriptionResults.map(r => ({
        name: `${this.appName} — ${r.plan.toUpperCase()} Subscription`,
        id: r.productId
      })),
      prices: subscriptionResults.map(r => ({
        id: r.priceId,
        interval: "month",
        amount: plans.find(p => p.name === r.plan)?.amount || 0
      })),
      payment_links: subscriptionResults.map(r => ({
        plan: r.plan,
        url: r.paymentLink
      })),
      env: {
        secret_key: env.secret_prefix,
        publishable_key: env.publishable_prefix
      },
      webhook: {
        planned_url: `${process.env.CLIENT_URL || 'https://vibra-ai.replit.app'}/api/webhooks/stripe`,
        events: [
          "checkout.session.completed",
          "customer.subscription.created",
          "customer.subscription.updated",
          "customer.subscription.deleted",
          "invoice.payment_succeeded",
          "invoice.payment_failed",
          "payment_intent.succeeded",
          "payment_intent.payment_failed"
        ]
      }
    };
  }
}
