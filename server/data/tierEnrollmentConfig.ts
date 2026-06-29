/**
 * Tier Enrollment Configuration
 * 
 * Each tier has its own dedicated enrollment form with NO comparison to other tiers.
 * Consultant controls which tier is presented to the customer.
 * Only the selected tier's pricing and features are displayed.
 */

export type TierType = 'standard' | 'year5-6-elite' | 'year7-elite' | 'year8-elite' | 'year9-elite';

export interface PaymentOption {
  type: 'upfront' | 'installment';
  label: string;
  description: string;
  upfrontAmount: number;
  depositAmount?: number;
  depositPercentage?: number;
  monthlyAmount?: number;
  monthlyCount?: number;
  totalAmount: number;
}

export interface TierEnrollmentConfig {
  id: TierType;
  name: string;
  yearLevel: string;
  description: string;
  features: string[];
  paymentOptions: PaymentOption[];
  consultantNotes?: string;
}

/**
 * TIER 1: STANDARD (All Year Levels)
 * Available for: Year 5/6, Year 7, Year 8, Year 9
 */
export const standardTierConfig: TierEnrollmentConfig = {
  id: 'standard',
  name: 'Standard Mathematics Course',
  yearLevel: 'Year 5/6, 7, 8, or 9',
  description: 'Access to year-level appropriate curriculum with dedicated teacher support',
  features: [
    'Access to year-level appropriate curriculum',
    '1 dedicated teacher',
    'Unlimited lessons access',
    'Progress tracking & detailed reports',
    'Email support',
    'Monthly progress updates to parents',
  ],
  paymentOptions: [
    {
      type: 'upfront',
      label: 'Full Payment',
      description: 'Pay the full amount upfront',
      upfrontAmount: 997,
      totalAmount: 997,
    },
    {
      type: 'installment',
      label: 'Payment Plan',
      description: '50% deposit now, then 2 equal monthly payments',
      depositAmount: 548.50,
      depositPercentage: 50,
      monthlyAmount: 274.25,
      monthlyCount: 2,
      totalAmount: 1097,
    },
  ],
  consultantNotes: 'Standard tier is ideal for students who need structured learning with teacher support but do not require intensive one-on-one sessions.',
};

/**
 * TIER 2: YEAR 5/6 ELITE
 */
export const year56EliteTierConfig: TierEnrollmentConfig = {
  id: 'year5-6-elite',
  name: 'Year 5/6 Mathematics Excellence - Elite',
  yearLevel: 'Year 5/6',
  description: 'Premium tier with dedicated elite teacher and twice-weekly Zoom sessions',
  features: [
    'Year 5/6 curriculum',
    'Dedicated elite teacher assignment',
    '2x weekly Zoom sessions (live tutoring)',
    'Personalized learning plan',
    'Priority email support (24-hour response)',
    'Certification tracking & achievement badges',
    'Monthly progress reports',
    'Access to exclusive learning resources',
  ],
  paymentOptions: [
    {
      type: 'upfront',
      label: 'Full Payment',
      description: 'Pay the full amount upfront',
      upfrontAmount: 5897,
      totalAmount: 5897,
    },
    {
      type: 'installment',
      label: 'Payment Plan',
      description: '30% deposit now, then 3 equal monthly payments',
      depositAmount: 1892.10,
      depositPercentage: 30,
      monthlyAmount: 1471.63,
      monthlyCount: 3,
      totalAmount: 6307,
    },
  ],
  consultantNotes: 'Year 5/6 Elite is designed for students who benefit from intensive one-on-one support and regular live tutoring sessions.',
};

/**
 * TIER 3: YEAR 7 ELITE
 */
export const year7EliteTierConfig: TierEnrollmentConfig = {
  id: 'year7-elite',
  name: 'Year 7 Mathematics Excellence - Elite',
  yearLevel: 'Year 7',
  description: 'Premium tier with dedicated elite teacher and twice-weekly Zoom sessions',
  features: [
    'Year 7 curriculum',
    'Dedicated elite teacher assignment',
    '2x weekly Zoom sessions (live tutoring)',
    'Personalized learning plan',
    'Priority email support (24-hour response)',
    'Certification tracking & achievement badges',
    'Monthly progress reports',
    'Access to exclusive learning resources',
  ],
  paymentOptions: [
    {
      type: 'upfront',
      label: 'Full Payment',
      description: 'Pay the full amount upfront',
      upfrontAmount: 5897,
      totalAmount: 5897,
    },
    {
      type: 'installment',
      label: 'Payment Plan',
      description: '30% deposit now, then 3 equal monthly payments',
      depositAmount: 1892.10,
      depositPercentage: 30,
      monthlyAmount: 1471.63,
      monthlyCount: 3,
      totalAmount: 6307,
    },
  ],
  consultantNotes: 'Year 7 Elite is designed for students who benefit from intensive one-on-one support and regular live tutoring sessions.',
};

/**
 * TIER 4: YEAR 8 ELITE
 */
export const year8EliteTierConfig: TierEnrollmentConfig = {
  id: 'year8-elite',
  name: 'Year 8 Mathematics Excellence - Elite',
  yearLevel: 'Year 8',
  description: 'Premium tier with dedicated elite teacher and twice-weekly Zoom sessions',
  features: [
    'Year 8 curriculum',
    'Dedicated elite teacher assignment',
    '2x weekly Zoom sessions (live tutoring)',
    'Personalized learning plan',
    'Priority email support (24-hour response)',
    'Certification tracking & achievement badges',
    'Monthly progress reports',
    'Access to exclusive learning resources',
  ],
  paymentOptions: [
    {
      type: 'upfront',
      label: 'Full Payment',
      description: 'Pay the full amount upfront',
      upfrontAmount: 6897,
      totalAmount: 6897,
    },
    {
      type: 'installment',
      label: 'Payment Plan',
      description: '30% deposit now, then 3 equal monthly payments',
      depositAmount: 2189.10,
      depositPercentage: 30,
      monthlyAmount: 1702.63,
      monthlyCount: 3,
      totalAmount: 7297,
    },
  ],
  consultantNotes: 'Year 8 Elite is designed for students who benefit from intensive one-on-one support and regular live tutoring sessions.',
};

/**
 * TIER 5: YEAR 9 ELITE
 */
export const year9EliteTierConfig: TierEnrollmentConfig = {
  id: 'year9-elite',
  name: 'Year 9 Mathematics Excellence - Elite',
  yearLevel: 'Year 9',
  description: 'Premium tier with dedicated elite teacher and twice-weekly Zoom sessions',
  features: [
    'Year 9 curriculum',
    'Dedicated elite teacher assignment',
    '2x weekly Zoom sessions (live tutoring)',
    'Personalized learning plan',
    'Priority email support (24-hour response)',
    'Certification tracking & achievement badges',
    'Monthly progress reports',
    'Access to exclusive learning resources',
  ],
  paymentOptions: [
    {
      type: 'upfront',
      label: 'Full Payment',
      description: 'Pay the full amount upfront',
      upfrontAmount: 7897,
      totalAmount: 7897,
    },
    {
      type: 'installment',
      label: 'Payment Plan',
      description: '30% deposit now, then 3 equal monthly payments',
      depositAmount: 2504.10,
      depositPercentage: 30,
      monthlyAmount: 1947.63,
      monthlyCount: 3,
      totalAmount: 8347,
    },
  ],
  consultantNotes: 'Year 9 Elite is designed for students who benefit from intensive one-on-one support and regular live tutoring sessions.',
};

/**
 * Get tier configuration by ID
 */
export function getTierConfig(tierId: TierType): TierEnrollmentConfig {
  const configs: Record<TierType, TierEnrollmentConfig> = {
    'standard': standardTierConfig,
    'year5-6-elite': year56EliteTierConfig,
    'year7-elite': year7EliteTierConfig,
    'year8-elite': year8EliteTierConfig,
    'year9-elite': year9EliteTierConfig,
  };

  const config = configs[tierId];
  if (!config) {
    throw new Error(`Unknown tier: ${tierId}`);
  }
  return config;
}

/**
 * Get all tier configurations
 */
export function getAllTierConfigs(): TierEnrollmentConfig[] {
  return [
    standardTierConfig,
    year56EliteTierConfig,
    year7EliteTierConfig,
    year8EliteTierConfig,
    year9EliteTierConfig,
  ];
}

/**
 * Calculate total cost for a payment option
 */
export function calculateTotalCost(tierId: TierType, paymentType: 'upfront' | 'installment'): number {
  const config = getTierConfig(tierId);
  const option = config.paymentOptions.find(opt => opt.type === paymentType);
  if (!option) {
    throw new Error(`Payment option not found: ${paymentType}`);
  }
  return option.totalAmount;
}

/**
 * Format payment option for display
 */
export function formatPaymentOption(option: PaymentOption): string {
  if (option.type === 'upfront') {
    return `Full Payment: $${option.upfrontAmount.toFixed(2)}`;
  }

  const deposit = option.depositAmount?.toFixed(2) || '0.00';
  const monthly = option.monthlyAmount?.toFixed(2) || '0.00';
  const count = option.monthlyCount || 0;

  return `30% Deposit: $${deposit} + ${count} × $${monthly}`;
}

/**
 * Validate tier enrollment data
 */
export function validateTierEnrollment(tierId: TierType, paymentType: 'upfront' | 'installment'): boolean {
  try {
    const config = getTierConfig(tierId);
    const option = config.paymentOptions.find(opt => opt.type === paymentType);
    return option !== undefined;
  } catch {
    return false;
  }
}
