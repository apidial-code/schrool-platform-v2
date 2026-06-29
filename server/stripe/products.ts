/**
 * Stripe Products and Pricing Configuration
 * 
 * Elite Tier: $5,584 upfront OR $5,994 payment plan (30% deposit + 5 monthly)
 * Standard Tier: $997 upfront OR $1,188 payment plan (30% deposit + 5 monthly)
 */

export const STRIPE_PRODUCTS = {
  elite: {
    name: "SCHROOL Elite - Year 5/6 (6 Months)",
    description: "48 Zoom sessions with dedicated teacher, messaging, email support, progress guarantee",
    upfront: {
      amount: 558400, // $5,584.00 in cents
      currency: "aud",
      savings: 41000, // Save $410
    },
    paymentPlan: {
      totalAmount: 599400, // $5,994.00 in cents
      depositAmount: 179820, // 30% = $1,798.20
      monthlyAmount: 83916, // $839.16 per month
      installments: 5,
      currency: "aud",
    },
  },
  standard: {
    name: "SCHROOL Standard - Year 5/6 (12 Months)",
    description: "Self-paced dashboard access, lessons, exercises (no live sessions)",
    upfront: {
      amount: 99700, // $997.00 in cents
      currency: "aud",
      savings: 19100, // Save $191
    },
    paymentPlan: {
      totalAmount: 118800, // $1,188.00 in cents
      depositAmount: 35640, // 30% = $356.40
      monthlyAmount: 16632, // $166.32 per month
      installments: 5,
      currency: "aud",
    },
  },
} as const;

export type TierType = keyof typeof STRIPE_PRODUCTS;
export type PaymentType = "upfront" | "payment_plan";

/**
 * Get pricing details for a tier and payment type
 */
export function getPricing(tier: TierType, paymentType: PaymentType) {
  const product = STRIPE_PRODUCTS[tier];
  
  if (paymentType === "upfront") {
    return {
      amount: product.upfront.amount,
      currency: product.upfront.currency,
      savings: product.upfront.savings,
      description: `${product.name} - Upfront Payment (Save $${(product.upfront.savings / 100).toFixed(2)})`,
    };
  } else {
    return {
      depositAmount: product.paymentPlan.depositAmount,
      monthlyAmount: product.paymentPlan.monthlyAmount,
      installments: product.paymentPlan.installments,
      totalAmount: product.paymentPlan.totalAmount,
      currency: product.paymentPlan.currency,
      description: `${product.name} - Payment Plan (30% deposit + ${product.paymentPlan.installments} monthly)`,
    };
  }
}

/**
 * Format amount in cents to display string
 */
export function formatAmount(amountInCents: number): string {
  return `$${(amountInCents / 100).toFixed(2)}`;
}
