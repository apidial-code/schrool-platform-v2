# SCHROOL Payment Gateway Integration Plan
## Student Enrollment Fees & Invoicing System

**Document Version:** 1.0  
**Date:** February 3, 2026  
**Status:** Strategic Planning Phase  
**Timeline:** 2-3 weeks implementation

---

## Executive Summary

This document outlines a comprehensive payment gateway integration strategy for SCHROOL's student enrollment system. The plan leverages the existing Stripe integration to create a flexible, scalable payment system supporting multiple payment options, automated invoicing, and comprehensive financial reporting.

**Key Objectives:**
- Enable seamless student enrollment with flexible payment options
- Automate invoice generation and payment tracking
- Provide comprehensive financial reporting for administrators
- Ensure compliance with payment regulations (PCI-DSS, GDPR)
- Minimize manual payment processing overhead

---

## Phase A: Current Payment System Analysis

### Existing Infrastructure

**Database Schema (Current):**
```
enrollments table:
├── stripeCustomerId (Stripe customer reference)
├── stripeSubscriptionId (for recurring payments)
├── stripePaymentIntentId (for one-time payments)
├── paymentStatus (pending, paid, failed, refunded)
├── paymentType (upfront, payment_plan)
├── paymentAmount (total enrollment cost)
├── depositAmount (upfront payment)
├── monthlyAmount (recurring payment)
├── installmentsTotal (number of payments)
├── installmentsPaid (tracking progress)
└── enrollmentStatus (active, paused, cancelled)
```

**Current Stripe Integration:**
- ✅ Checkout session creation implemented
- ✅ Webhook handling for payment events
- ✅ Invoice PDF generation
- ✅ Payment history tracking
- ✅ Refund processing
- ✅ 26 vitest tests passing

**Enrollment Tiers (Current):**
1. **Free Tier** - No payment required
2. **Standard Tier** - $99/month (1 subject, 1 teacher)
3. **Elite Tier** - $199/month (2 subjects, dedicated teacher + Zoom sessions)

### Gaps & Opportunities

**Current Gaps:**
- ❌ No multi-currency support
- ❌ No discount/coupon system
- ❌ No payment plan flexibility (only 30% deposit + 4 months)
- ❌ No subscription pause/resume
- ❌ No bulk enrollment (family plans)
- ❌ Limited financial reporting

**Opportunities:**
- ✅ Stripe Tax integration for automated tax calculation
- ✅ Stripe Billing for subscription management
- ✅ Stripe Connect for teacher payments
- ✅ Stripe Financial Connections for bank verification
- ✅ Stripe Radar for fraud detection

---

## Phase B: Payment Options & Pricing Strategy

### Enrollment Pricing Tiers

#### Tier 1: Standard (All Year Levels: 5/6, 7, 8, 9)
- **Price:** $997 (full payment)
- **OR Payment Plan:** 50% deposit ($548.50 on $1,097) + 2 equal monthly payments of $274.25
- **Features:**
  - Access to year-level appropriate curriculum
  - 1 assigned teacher
  - Unlimited lessons access
  - Progress tracking & reports
  - Email support
- **Year Levels:** Year 5/6, Year 7, Year 8, Year 9

#### Tier 2: Year 5/6 Elite
- **Price:** $5,897 (full payment)
- **OR Payment Plan:** 30% deposit ($1,892.10 on $6,307) + 3 equal monthly payments of $1,471.63
- **Features:**
  - Year 5/6 curriculum
  - Dedicated elite teacher assignment
  - 2x weekly Zoom sessions
  - Personalized learning plan
  - Priority support
  - Certification tracking

#### Tier 3: Year 7 Elite
- **Price:** $5,897 (full payment)
- **OR Payment Plan:** 30% deposit ($1,892.10 on $6,307) + 3 equal monthly payments of $1,471.63
- **Features:**
  - Year 7 curriculum
  - Dedicated elite teacher assignment
  - 2x weekly Zoom sessions
  - Personalized learning plan
  - Priority support
  - Certification tracking

#### Tier 4: Year 8 Elite
- **Price:** $6,897 (full payment)
- **OR Payment Plan:** 30% deposit ($2,189.10 on $7,297) + 3 equal monthly payments of $1,702.63
- **Features:**
  - Year 8 curriculum
  - Dedicated elite teacher assignment
  - 2x weekly Zoom sessions
  - Personalized learning plan
  - Priority support
  - Certification tracking

#### Tier 5: Year 9 Elite
- **Price:** $7,897 (full payment)
- **OR Payment Plan:** 30% deposit ($2,504.10 on $8,347) + 3 equal monthly payments of $1,947.63
- **Features:**
  - Year 9 curriculum
  - Dedicated elite teacher assignment
  - 2x weekly Zoom sessions
  - Personalized learning plan
  - Priority support
  - Certification tracking

### Payment Plan Options

#### Option 1: Full Upfront Payment
- **Payment:** 100% due immediately
- **Discount:** 5% (if annual)
- **Best For:** Committed parents, annual commitments

#### Option 2: Deposit + Monthly Installments (Current)
- **Deposit:** 30% upfront
- **Installments:** Remaining 70% over 4 months
- **Example (Standard $99/month):**
  - Month 1: $29.70 (deposit) + $99 (month 1) = $128.70
  - Months 2-4: $99/month
  - Total: $426 (for 4 months)

#### Option 3: Monthly Subscription (Most Flexible)
- **Payment:** Full amount due monthly
- **Cancellation:** 30-day notice required
- **Best For:** Trial periods, flexible commitment

#### Option 4: Quarterly Payment
- **Payment:** 3 months upfront
- **Discount:** 5% (vs. monthly)
- **Best For:** Medium-term commitment

#### Option 5: Annual Payment
- **Payment:** 12 months upfront
- **Discount:** 10% (vs. monthly)
- **Best For:** Long-term commitment, maximum savings

### Discount & Promotion Strategy

#### Automatic Discounts
- **Early Bird:** 15% off first 3 months (new students)
- **Sibling Discount:** 10% off second student in family
- **Loyalty Discount:** 5% off after 6 months continuous enrollment
- **Referral Bonus:** $25 credit for each referred student

#### Promotional Campaigns
- **New Year Special:** 20% off January-March
- **Back-to-School:** 15% off July-August
- **Holiday Bundle:** 25% off December-February
- **Teacher Appreciation:** 10% off for teacher referrals

#### Coupon System
- Admin-generated discount codes
- Time-limited (start/end dates)
- Usage limits (per code, per customer)
- Percentage or fixed amount discounts
- Minimum purchase requirements

---

## Phase C: Invoice & Billing System

### Invoice Generation

#### Invoice Components
```
Invoice Header:
├── Invoice Number (INV-2026-001234)
├── Invoice Date
├── Due Date
├── Payment Status (Paid, Pending, Overdue)
└── Invoice Period (e.g., Feb 1 - Feb 28, 2026)

Customer Information:
├── Student Name
├── Parent/Guardian Name
├── Email Address
├── Billing Address
└── Phone Number

Itemized Services:
├── Service Description (e.g., "Standard Tier - February 2026")
├── Quantity (1)
├── Unit Price ($99.00)
├── Discount Applied (if any)
├── Subtotal
├── Tax (if applicable)
└── Total Amount Due

Payment Information:
├── Payment Method (Credit Card, Bank Transfer)
├── Payment Terms
├── Stripe Payment Intent ID
└── Receipt URL (for paid invoices)

Footer:
├── Company Details (SCHROOL)
├── Tax ID
├── Contact Information
└── Payment Instructions
```

#### Invoice Types

**1. Enrollment Invoice**
- Generated when student enrolls
- Shows initial payment breakdown
- Includes deposit + installment schedule (if applicable)

**2. Monthly Invoice**
- Generated on subscription renewal date
- Shows monthly charge
- Includes any promotional discounts

**3. Adjustment Invoice**
- Generated for refunds, credits, or corrections
- Shows reason for adjustment
- Updates payment status

**4. Consolidated Invoice**
- For family plans (multiple students)
- Shows all charges by student
- Single payment for entire family

### Payment Tracking System

#### Payment Status Workflow
```
Pending → Processing → Paid → Completed
   ↓          ↓         ↓
Failed → Retry → Refunded → Cancelled
```

#### Tracking Fields
- Payment Date
- Payment Method
- Amount Paid
- Remaining Balance
- Next Payment Due Date
- Payment History (all transactions)
- Refund Status (if applicable)

#### Automated Reminders
- **7 Days Before Due:** Payment reminder email
- **Due Date:** Payment due notification
- **3 Days Overdue:** First overdue notice
- **7 Days Overdue:** Second notice + enrollment pause warning
- **14 Days Overdue:** Enrollment suspended
- **30 Days Overdue:** Enrollment cancelled

### Financial Reporting

#### Admin Dashboard Reports

**1. Revenue Report**
- Total revenue (daily, weekly, monthly, yearly)
- Revenue by tier (Free, Standard, Elite, Family)
- Revenue by payment method
- Revenue trends and forecasts

**2. Subscription Report**
- Active subscriptions count
- New subscriptions (this period)
- Cancelled subscriptions
- Churn rate analysis
- Lifetime value (LTV) by cohort

**3. Payment Report**
- Total payments processed
- Failed payment attempts
- Refunds issued
- Average transaction value
- Payment success rate

**4. Accounts Receivable Report**
- Outstanding invoices
- Overdue payments
- Days sales outstanding (DSO)
- Aging analysis (30, 60, 90+ days)

**5. Tax Report**
- Sales tax collected (by jurisdiction)
- Tax remittance schedule
- Tax compliance documentation

**6. Financial Reconciliation**
- Stripe balance vs. database records
- Discrepancies and adjustments
- Monthly reconciliation checklist

### Invoicing Automation

#### Automated Invoice Generation
```
Trigger: Subscription renewal date
├── Fetch subscription details
├── Calculate charges (base + discounts)
├── Calculate taxes (if applicable)
├── Generate PDF invoice
├── Send to customer email
├── Create database record
└── Update payment tracking
```

#### Automated Payment Collection
```
Trigger: Payment due date
├── Retrieve payment method
├── Attempt charge via Stripe
├── If successful:
│   ├── Mark invoice as paid
│   ├── Send receipt email
│   └── Update enrollment status
└── If failed:
    ├── Retry after 3 days
    ├── Send payment failure notification
    └── Schedule manual review
```

---

## Phase D: Implementation Roadmap

### Week 1: Foundation & Setup

**Tasks:**
- [ ] Review and finalize pricing strategy
- [ ] Design invoice template
- [ ] Set up Stripe Billing for subscriptions
- [ ] Configure Stripe Tax for automated tax calculation
- [ ] Create database migrations for new fields

**Deliverables:**
- Pricing documentation
- Invoice template (HTML/CSS)
- Stripe Billing configuration
- Database schema updates

### Week 2: Backend Implementation

**Tasks:**
- [ ] Build enrollment pricing engine
- [ ] Implement payment plan logic
- [ ] Create invoice generation service
- [ ] Build payment tracking system
- [ ] Implement automated reminders
- [ ] Create financial reporting APIs

**Deliverables:**
- tRPC procedures for enrollment
- Invoice generation service
- Payment tracking APIs
- Reporting endpoints
- 30+ vitest tests

### Week 3: Frontend & Integration

**Tasks:**
- [ ] Build enrollment checkout flow
- [ ] Create payment method selection UI
- [ ] Build invoice view/download
- [ ] Create payment history page
- [ ] Build admin financial dashboard
- [ ] Implement automated email notifications

**Deliverables:**
- Enrollment UI components
- Payment history view
- Admin dashboard
- Email templates
- Full integration testing

### Week 4: Testing & Deployment

**Tasks:**
- [ ] End-to-end testing (all payment scenarios)
- [ ] Security testing (PCI-DSS compliance)
- [ ] Performance testing
- [ ] User acceptance testing
- [ ] Documentation
- [ ] Production deployment

**Deliverables:**
- Test report
- Security audit
- User documentation
- Deployment checklist
- Go-live plan

---

## Phase E: Compliance & Security

### PCI-DSS Compliance

**Requirements:**
- ✅ Use Stripe for all payment processing (Stripe is PCI-DSS Level 1 certified)
- ✅ Never store full credit card numbers
- ✅ Use Stripe Payment Methods API
- ✅ Implement SSL/TLS for all transactions
- ✅ Regular security audits
- ✅ Incident response plan

**Implementation:**
- Use Stripe's hosted checkout (reduces PCI scope)
- Implement webhook signature verification
- Encrypt sensitive data in transit and at rest
- Regular penetration testing

### GDPR Compliance

**Requirements:**
- ✅ Explicit consent for payment processing
- ✅ Right to access payment data
- ✅ Right to erasure (right to be forgotten)
- ✅ Data portability
- ✅ Privacy policy updates

**Implementation:**
- Consent checkbox on enrollment form
- Data export functionality
- Secure data deletion process
- Privacy policy documentation

### Data Security

**Measures:**
- [ ] SSL/TLS encryption for all transactions
- [ ] Tokenization of payment methods
- [ ] Webhook signature verification
- [ ] Rate limiting on payment endpoints
- [ ] Fraud detection (Stripe Radar)
- [ ] Regular security audits
- [ ] Incident response plan

### Refund Policy

**Policy:**
- 7-day money-back guarantee for new enrollments
- Prorated refunds for mid-month cancellations
- No refunds for completed services
- Refund processing within 5-10 business days

**Implementation:**
- Automated refund processing via Stripe
- Email notification to customer
- Refund status tracking
- Dispute resolution process

---

## Technical Architecture

### Database Schema Additions

```sql
-- Payment Plans Table
CREATE TABLE payment_plans (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  description TEXT,
  duration_months INT,
  discount_percentage DECIMAL(5,2),
  is_active BOOLEAN,
  created_at TIMESTAMP
);

-- Invoices Table
CREATE TABLE invoices (
  id INT PRIMARY KEY AUTO_INCREMENT,
  invoice_number VARCHAR(50) UNIQUE,
  enrollment_id INT,
  issue_date TIMESTAMP,
  due_date TIMESTAMP,
  amount_total DECIMAL(10,2),
  amount_paid DECIMAL(10,2),
  tax_amount DECIMAL(10,2),
  status ENUM('draft', 'sent', 'paid', 'overdue', 'cancelled'),
  pdf_url VARCHAR(500),
  created_at TIMESTAMP,
  FOREIGN KEY (enrollment_id) REFERENCES enrollments(id)
);

-- Payment Transactions Table
CREATE TABLE payment_transactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  invoice_id INT,
  stripe_payment_intent_id VARCHAR(255),
  amount DECIMAL(10,2),
  payment_method VARCHAR(50),
  status ENUM('pending', 'processing', 'succeeded', 'failed'),
  failure_reason TEXT,
  transaction_date TIMESTAMP,
  FOREIGN KEY (invoice_id) REFERENCES invoices(id)
);

-- Discounts/Coupons Table
CREATE TABLE discount_codes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE,
  discount_type ENUM('percentage', 'fixed'),
  discount_value DECIMAL(10,2),
  max_uses INT,
  used_count INT DEFAULT 0,
  valid_from TIMESTAMP,
  valid_until TIMESTAMP,
  is_active BOOLEAN,
  created_at TIMESTAMP
);

-- Payment Reminders Table
CREATE TABLE payment_reminders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  invoice_id INT,
  reminder_type ENUM('due_soon', 'overdue_1', 'overdue_2', 'suspended'),
  sent_at TIMESTAMP,
  FOREIGN KEY (invoice_id) REFERENCES invoices(id)
);
```

### API Endpoints

**Enrollment & Payment:**
```
POST /api/trpc/enrollment.createWithPayment
  - Create enrollment with payment
  - Input: studentId, tierId, paymentPlanId, paymentMethod
  - Output: checkoutSessionUrl

POST /api/trpc/enrollment.updatePaymentMethod
  - Update payment method for subscription
  - Input: enrollmentId, paymentMethodId

GET /api/trpc/enrollment.getPaymentHistory
  - Get payment history for enrollment
  - Input: enrollmentId
  - Output: [transactions]
```

**Invoicing:**
```
GET /api/trpc/invoice.getInvoice
  - Get invoice details
  - Input: invoiceId
  - Output: invoice object

GET /api/trpc/invoice.downloadPDF
  - Download invoice as PDF
  - Input: invoiceId
  - Output: PDF file

GET /api/trpc/invoice.getOutstanding
  - Get outstanding invoices for user
  - Input: userId
  - Output: [invoices]
```

**Admin Reporting:**
```
GET /api/trpc/admin.getRevenueReport
  - Get revenue statistics
  - Input: dateRange, groupBy
  - Output: revenue data

GET /api/trpc/admin.getSubscriptionReport
  - Get subscription metrics
  - Input: dateRange
  - Output: subscription data

GET /api/trpc/admin.getAccountsReceivable
  - Get outstanding payments
  - Input: dateRange, sortBy
  - Output: [overdue invoices]
```

### Stripe Integration Points

**Stripe Products & Prices:**
```
Products:
├── Standard Tier
│   ├── Price: Monthly ($99)
│   ├── Price: Quarterly ($282.75)
│   └── Price: Annual ($1,069.20)
├── Elite Tier
│   ├── Price: Monthly ($199)
│   ├── Price: Quarterly ($566.25)
│   └── Price: Annual ($2,148.60)
└── Family Plan
    ├── Price: Monthly ($299 + $99/student)
    ├── Price: Quarterly
    └── Price: Annual
```

**Webhook Events to Handle:**
- `checkout.session.completed` - Enrollment initiated
- `invoice.paid` - Payment received
- `invoice.payment_failed` - Payment failed
- `customer.subscription.updated` - Subscription changed
- `customer.subscription.deleted` - Subscription cancelled
- `charge.refunded` - Refund processed

---

## Success Metrics

### Financial Metrics
- Total revenue generated
- Average revenue per user (ARPU)
- Monthly recurring revenue (MRR)
- Customer lifetime value (LTV)
- Churn rate
- Payment success rate (>95% target)

### Operational Metrics
- Invoice generation time (<1 second)
- Payment processing time (<5 seconds)
- Failed payment recovery rate (>80% target)
- Customer support tickets related to payments (<5% target)

### User Experience Metrics
- Checkout completion rate (>90% target)
- Payment method acceptance rate
- Customer satisfaction with payment process (>4.5/5 stars)

---

## Risk Mitigation

### Risks & Mitigation Strategies

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Payment processing failures | High | Implement retry logic, fallback payment methods |
| Fraud/chargebacks | Medium | Use Stripe Radar, implement verification |
| Data breaches | Critical | PCI-DSS compliance, encryption, regular audits |
| Tax compliance issues | High | Use Stripe Tax, maintain audit trail |
| Customer disputes | Medium | Clear documentation, dispute resolution process |
| System downtime | High | Redundancy, monitoring, incident response |

---

## Timeline & Resource Requirements

### Timeline
- **Planning & Design:** 1 week
- **Development:** 2 weeks
- **Testing & QA:** 1 week
- **Deployment & Go-Live:** 1 week
- **Total:** 4-5 weeks

### Resources Required
- 1 Backend Developer (full-time)
- 1 Frontend Developer (full-time)
- 1 QA Engineer (part-time)
- 1 DevOps Engineer (part-time)
- 1 Product Manager (oversight)

### Budget Considerations
- Stripe processing fees: 2.9% + $0.30 per transaction
- Stripe Billing: $0.50 per invoice
- Stripe Tax: $0.01 per calculation
- Development costs: ~$15,000-20,000
- Testing & QA: ~$3,000-5,000

---

## Next Steps

1. **Stakeholder Review** - Present plan to leadership
2. **Finalize Pricing** - Confirm pricing tiers and payment plans
3. **Design Approval** - Get design team approval on invoice template
4. **Development Sprint Planning** - Break down into sprint tasks
5. **Stripe Configuration** - Set up products, prices, and webhooks
6. **Begin Development** - Start Week 1 tasks

---

## Appendix: Payment Flow Diagrams

### Enrollment Payment Flow
```
Student Selects Tier
    ↓
Choose Payment Plan (Monthly/Quarterly/Annual)
    ↓
Apply Discount Code (if any)
    ↓
Select Payment Method
    ↓
Stripe Checkout Session Created
    ↓
Customer Completes Payment
    ↓
Webhook: checkout.session.completed
    ↓
Create Enrollment Record
    ↓
Generate Invoice
    ↓
Send Confirmation Email
    ↓
Activate Student Access
```

### Recurring Payment Flow
```
Subscription Renewal Date Reached
    ↓
Generate Invoice
    ↓
Send Invoice Email
    ↓
Attempt Payment via Stripe
    ↓
If Successful:
├── Mark Invoice as Paid
├── Send Receipt
└── Continue Access
    
If Failed:
├── Retry after 3 days
├── Send Payment Failure Email
└── Schedule Manual Review
```

### Financial Reporting Flow
```
Admin Requests Report
    ↓
Query Database & Stripe API
    ↓
Aggregate Data
    ↓
Calculate Metrics
    ↓
Generate Report
    ↓
Display in Dashboard
    ↓
Export to CSV/PDF (optional)
```

---

**Document End**

*This plan is subject to revision based on stakeholder feedback and business requirements.*
