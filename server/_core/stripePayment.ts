import Stripe from "stripe";
import { ENV } from "./env";
import { getDb } from "../db";
import { enrollments, users } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

const stripe = new Stripe(ENV.stripeSecretKey, {
  apiVersion: "2025-12-15.clover",
});

export interface CheckoutSessionData {
  enrollmentId: number;
  userId: number;
  courseTitle: string;
  amount: number; // in cents
  paymentType: "upfront" | "payment_plan";
  successUrl: string;
  cancelUrl: string;
}

export interface InvoiceData {
  enrollmentId: number;
  amount: number;
  description: string;
  customerEmail: string;
  customerName: string;
}

/**
 * Create a Stripe checkout session for enrollment payment
 */
export async function createCheckoutSession(
  data: CheckoutSessionData
): Promise<string> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Get user details
    const userResult = await db.select().from(users).where(eq(users.id, data.userId)).limit(1);
    const user = userResult[0];

    if (!user) {
      throw new Error(`User not found: ${data.userId}`);
    }

    // Create Stripe customer if not exists
    let customerId = "";
    const enrollmentResult = await db.select().from(enrollments).where(eq(enrollments.id, data.enrollmentId)).limit(1);
    const enrollment = enrollmentResult?.[0];

    if (enrollment?.stripeCustomerId) {
      customerId = enrollment.stripeCustomerId;
    } else {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: {
          userId: data.userId.toString(),
          enrollmentId: data.enrollmentId.toString(),
        },
      });
      customerId = customer.id;

      // Update enrollment with customer ID
      await db
        .update(enrollments)
        .set({ stripeCustomerId: customerId })
        .where(eq(enrollments.id, data.enrollmentId));
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      customer: customerId,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: data.courseTitle,
              description: `SCHROOL ${data.courseTitle} - ${data.paymentType === "upfront" ? "Full Payment" : "Deposit"}`,
              metadata: {
                enrollmentId: data.enrollmentId.toString(),
                paymentType: data.paymentType,
              },
            },
            unit_amount: data.amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: data.successUrl,
      cancel_url: data.cancelUrl,
      client_reference_id: data.enrollmentId.toString(),
      metadata: {
        enrollmentId: data.enrollmentId.toString(),
        userId: data.userId.toString(),
        paymentType: data.paymentType,
      },
    });

    return session.url || "";
  } catch (error) {
    console.error("[Stripe] Checkout session creation failed:", error);
    throw error;
  }
}

/**
 * Create a Stripe subscription for payment plan
 */
export async function createPaymentPlanSubscription(
  data: CheckoutSessionData & { monthlyAmount: number; installments: number }
): Promise<string> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Get user details
    const userResult = await db.select().from(users).where(eq(users.id, data.userId)).limit(1);
    const user = userResult[0];

    if (!user) {
      throw new Error(`User not found: ${data.userId}`);
    }

    // Create or get Stripe customer
    let customerId = "";
    const enrollment = await db.query.enrollments.findFirst({
      where: eq(enrollments.id, data.enrollmentId),
    });

    if (enrollment?.stripeCustomerId) {
      customerId = enrollment.stripeCustomerId;
    } else {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: {
          userId: data.userId.toString(),
          enrollmentId: data.enrollmentId.toString(),
        },
      });
      customerId = customer.id;

      await db
        .update(enrollments)
        .set({ stripeCustomerId: customerId })
        .where(eq(enrollments.id, data.enrollmentId));
    }

    // Create product and price for subscription
    const product = await stripe.products.create({
      name: data.courseTitle,
      description: `SCHROOL ${data.courseTitle} - Monthly Payment Plan`,
      metadata: {
        enrollmentId: data.enrollmentId.toString(),
      },
    });

    const price = await stripe.prices.create({
      product: product.id,
      currency: "usd",
      unit_amount: data.monthlyAmount,
      recurring: {
        interval: "month",
        interval_count: 1,
      },
    });

    // Create checkout session for subscription
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      customer: customerId,
      line_items: [
        {
          price: price.id,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: data.successUrl,
      cancel_url: data.cancelUrl,
      client_reference_id: data.enrollmentId.toString(),
      metadata: {
        enrollmentId: data.enrollmentId.toString(),
        userId: data.userId.toString(),
        paymentType: "payment_plan",
        installments: data.installments.toString(),
      },
    });

    return session.url || "";
  } catch (error) {
    console.error("[Stripe] Payment plan subscription creation failed:", error);
    throw error;
  }
}

/**
 * Retrieve a Stripe payment intent
 */
export async function getPaymentIntent(
  paymentIntentId: string
): Promise<Stripe.PaymentIntent> {
  try {
    return await stripe.paymentIntents.retrieve(paymentIntentId);
  } catch (error) {
    console.error("[Stripe] Payment intent retrieval failed:", error);
    throw error;
  }
}

/**
 * Refund a payment
 */
export async function refundPayment(
  paymentIntentId: string,
  amount?: number
): Promise<Stripe.Refund> {
  try {
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount, // in cents, optional for full refund
    });

    console.log("[Stripe] Refund created:", refund.id);
    return refund;
  } catch (error) {
    console.error("[Stripe] Refund creation failed:", error);
    throw error;
  }
}

/**
 * Verify webhook signature
 */
export function verifyWebhookSignature(
  body: string,
  signature: string
): Stripe.Event {
  try {
    return stripe.webhooks.constructEvent(
      body,
      signature,
      ENV.stripeWebhookSecret
    );
  } catch (error) {
    console.error("[Stripe] Webhook signature verification failed:", error);
    throw error;
  }
}

/**
 * Handle checkout.session.completed event
 */
export async function handleCheckoutSessionCompleted(
  session: Stripe.Checkout.Session
): Promise<void> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const enrollmentId = parseInt(session.client_reference_id || "0");
    if (!enrollmentId) {
      throw new Error("Invalid enrollment ID in session");
    }

    // Update enrollment payment status
    await db
      .update(enrollments)
      .set({
        paymentStatus: "paid",
        stripePaymentIntentId: session.payment_intent as string,
        status: "active",
        startDate: new Date(),
      })
      .where(eq(enrollments.id, enrollmentId));

    console.log(
      "[Stripe] Checkout session completed for enrollment:",
      enrollmentId
    );
  } catch (error) {
    console.error("[Stripe] Checkout session handling failed:", error);
    throw error;
  }
}

/**
 * Handle payment_intent.succeeded event
 */
export async function handlePaymentIntentSucceeded(
  paymentIntent: Stripe.PaymentIntent
): Promise<void> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Find enrollment by payment intent ID
    const enrollment = await db.query.enrollments.findFirst({
      where: eq(enrollments.stripePaymentIntentId, paymentIntent.id),
    });

    if (!enrollment) {
      console.warn(
        "[Stripe] No enrollment found for payment intent:",
        paymentIntent.id
      );
      return;
    }

    // Update enrollment payment status
    await db
      .update(enrollments)
      .set({
        paymentStatus: "paid",
        status: "active",
        startDate: new Date(),
      })
      .where(eq(enrollments.id, enrollment.id));

    console.log(
      "[Stripe] Payment intent succeeded for enrollment:",
      enrollment.id
    );
  } catch (error) {
    console.error("[Stripe] Payment intent handling failed:", error);
    throw error;
  }
}

/**
 * Handle payment_intent.payment_failed event
 */
export async function handlePaymentIntentFailed(
  paymentIntent: Stripe.PaymentIntent
): Promise<void> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Find enrollment by payment intent ID
    const enrollment = await db.query.enrollments.findFirst({
      where: eq(enrollments.stripePaymentIntentId, paymentIntent.id),
    });

    if (!enrollment) {
      console.warn(
        "[Stripe] No enrollment found for payment intent:",
        paymentIntent.id
      );
      return;
    }

    // Update enrollment payment status
    await db
      .update(enrollments)
      .set({
        paymentStatus: "failed",
        status: "pending",
      })
      .where(eq(enrollments.id, enrollment.id));

    console.log(
      "[Stripe] Payment intent failed for enrollment:",
      enrollment.id
    );
  } catch (error) {
    console.error("[Stripe] Payment failure handling failed:", error);
    throw error;
  }
}

/**
 * Handle customer.subscription.updated event
 */
export async function handleSubscriptionUpdated(
  subscription: Stripe.Subscription
): Promise<void> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const enrollmentId = parseInt(
      (subscription.metadata?.enrollmentId as string) || "0"
    );
    if (!enrollmentId) {
      console.warn("[Stripe] No enrollment ID in subscription metadata");
      return;
    }

    // Update subscription status
    const status =
      subscription.status === "active" ? "paid" : "pending";

    await db
      .update(enrollments)
      .set({
        paymentStatus: status,
        stripeSubscriptionId: subscription.id,
      })
      .where(eq(enrollments.id, enrollmentId));

    console.log(
      "[Stripe] Subscription updated for enrollment:",
      enrollmentId
    );
  } catch (error) {
    console.error("[Stripe] Subscription update handling failed:", error);
    throw error;
  }
}

/**
 * Get payment history for an enrollment
 */
export async function getPaymentHistory(
  enrollmentId: number
): Promise<Stripe.Charge[]> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const enrollment = await db.query.enrollments.findFirst({
      where: eq(enrollments.id, enrollmentId),
    });

    if (!enrollment || !enrollment.stripeCustomerId) {
      return [];
    }

    const charges = await stripe.charges.list({
      customer: enrollment.stripeCustomerId,
      limit: 100,
    });

    return charges.data;
  } catch (error) {
    console.error("[Stripe] Payment history retrieval failed:", error);
    throw error;
  }
}
