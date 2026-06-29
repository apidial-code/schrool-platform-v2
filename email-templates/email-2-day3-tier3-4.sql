-- Email 2 (Day 3) - Urgent Intervention Stories
-- Tier 3 (55-69%): Gap-closing success stories
-- Tier 4 (<55%): Crisis turnaround stories

-- ============================================================================
-- TIER 3 (55-69%): GAP-CLOSING SUCCESS STORIES
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, -- campaignId (diagnostic_test_completed)
  2, -- sequenceOrder (Email 2)
  3, -- performanceTier (55-69%)
  3, -- delayDays (Day 3)
  'How We Helped Students Like {{studentName}} Close the Gap in 3 Months',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gap-Closing Success Stories</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 40px 30px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">⚡ Closing the Gap: Real Results</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">Dear {{parentName}},</p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                I won\'t sugarcoat it: {{studentName}}\'s diagnostic score of <strong>{{testScore}}%</strong> shows significant gaps that will compound if not addressed immediately.
              </p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                But here\'s the good news—we\'ve seen this before, and we know exactly how to fix it:
              </p>
              
              <!-- Success Story 1 -->
              <div style="background-color: #fff5f7; border-left: 4px solid #f5576c; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #f5576c;">Kevin L. (Diagnostic: 62%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Failing fractions, decimals, and percentages. His mother was desperate. We enrolled him in Standard program with intensive gap-closing. <strong>3 months later: 78% on school exam.</strong> His mother: <em>\'I thought we\'d lost him to math. SCHROOL brought him back.\'</em>"
                </p>
              </div>
              
              <!-- Success Story 2 -->
              <div style="background-color: #fff5f7; border-left: 4px solid #f5576c; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #f5576c;">Priya S. (Diagnostic: 58%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Weak in problem sums and word problems. Joined our Standard program. We identified 7 critical gaps in her understanding. <strong>6 months later: 82% on PSLE prelim.</strong> Her father: <em>\'SCHROOL didn\'t just teach math—they rebuilt her foundation.\'</em>"
                </p>
              </div>
              
              <!-- Success Story 3 -->
              <div style="background-color: #fff5f7; border-left: 4px solid #f5576c; padding: 20px; margin: 0 0 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #f5576c;">Joshua T. (Diagnostic: 65%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Struggling with geometry and measurement. His parents tried 2 other centers—no improvement. We used diagnostic-driven teaching. <strong>4 months later: 85% on school exam.</strong> His mother: <em>\'SCHROOL found gaps other centers missed.\'</em>"
                </p>
              </div>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                <strong>What made these turnarounds possible?</strong>
              </p>
              
              <ul style="margin: 0 0 30px; padding-left: 20px; font-size: 16px; line-height: 1.8; color: #333333;">
                <li><strong>Diagnostic-driven teaching:</strong> We don\'t guess. We test, identify gaps, and target them systematically.</li>
                <li><strong>Intensive gap-closing:</strong> We go back to fundamentals and rebuild from there.</li>
                <li><strong>Structured practice:</strong> Daily homework, weekly assessments, monthly progress reports.</li>
                <li><strong>Parent communication:</strong> You\'ll know exactly where {{studentName}} stands every week.</li>
              </ul>
              
              <!-- Warning Box -->
              <div style="background-color: #fef3c7; border: 2px solid #f59e0b; padding: 20px; margin: 0 0 30px; border-radius: 6px;">
                <p style="margin: 0 0 10px; font-size: 16px; line-height: 1.6; color: #92400e;">
                  <strong>⚠️ Time is critical:</strong>
                </p>
                <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #92400e;">
                  Every week without intervention, the gap widens. Students who wait 6 months need 12 months to catch up. Students who start now can close gaps in 3-4 months.
                </p>
              </div>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                {{studentName}}\'s diagnostic revealed specific weak areas{{#if weakTopics}}: <strong>{{weakTopics}}</strong>{{/if}}. We know how to fix this.
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                <tr>
                  <td align="center">
                    <a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 18px 50px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 20px; font-weight: bold; box-shadow: 0 4px 6px rgba(245, 87, 108, 0.3);">
                      Enroll {{studentName}} NOW - $997/term
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0 0 10px; font-size: 14px; line-height: 1.6; color: #666666; text-align: center;">
                <strong>February intake:</strong> Only 8 spots remaining. Classes start Feb 3rd.
              </p>
              
              <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                Need to discuss {{studentName}}\'s specific gaps? Call <strong>+65 8123 4567</strong> for urgent consultation.
              </p>
              
              <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #333333;">
                Urgently,<br>
                <strong>Ms. Jennifer Wong</strong><br>
                Head of Remedial Programs<br>
                SCHROOL Learning Center
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #666666;">
                <strong>SCHROOL</strong> | Closing Gaps, Building Confidence<br>
                123 Education Hub, #05-67, Singapore 123456
              </p>
              <p style="margin: 0; font-size: 12px; color: #999999;">
                <a href="{{unsubscribeLink}}" style="color: #999999; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>',
  'Dear {{parentName}},

I won\'t sugarcoat it: {{studentName}}\'s diagnostic score of {{testScore}}% shows significant gaps that will compound if not addressed immediately.

But here\'s the good news—we\'ve seen this before, and we know exactly how to fix it:

KEVIN L. (Diagnostic: 62%)
Failing fractions, decimals, and percentages. His mother was desperate. We enrolled him in Standard program with intensive gap-closing. 3 MONTHS LATER: 78% on school exam. His mother: "I thought we\'d lost him to math. SCHROOL brought him back."

PRIYA S. (Diagnostic: 58%)
Weak in problem sums and word problems. Joined our Standard program. We identified 7 critical gaps in her understanding. 6 MONTHS LATER: 82% on PSLE prelim. Her father: "SCHROOL didn\'t just teach math—they rebuilt her foundation."

JOSHUA T. (Diagnostic: 65%)
Struggling with geometry and measurement. His parents tried 2 other centers—no improvement. We used diagnostic-driven teaching. 4 MONTHS LATER: 85% on school exam. His mother: "SCHROOL found gaps other centers missed."

WHAT MADE THESE TURNAROUNDS POSSIBLE?

• Diagnostic-driven teaching: We don\'t guess. We test, identify gaps, and target them systematically.
• Intensive gap-closing: We go back to fundamentals and rebuild from there.
• Structured practice: Daily homework, weekly assessments, monthly progress reports.
• Parent communication: You\'ll know exactly where {{studentName}} stands every week.

⚠️ TIME IS CRITICAL:
Every week without intervention, the gap widens. Students who wait 6 months need 12 months to catch up. Students who start now can close gaps in 3-4 months.

{{studentName}}\'s diagnostic revealed specific weak areas{{#if weakTopics}}: {{weakTopics}}{{/if}}. We know how to fix this.

ENROLL NOW: https://schrool.com/standard-enrollment
Standard Program: $997/term

February intake: Only 8 spots remaining. Classes start Feb 3rd.

Need to discuss {{studentName}}\'s specific gaps? Call +65 8123 4567 for urgent consultation.

Urgently,
Ms. Jennifer Wong
Head of Remedial Programs
SCHROOL Learning Center

---
SCHROOL | Closing Gaps, Building Confidence
123 Education Hub, #05-67, Singapore 123456
Unsubscribe: {{unsubscribeLink}}',
  1 -- enabled
);

-- ============================================================================
-- TIER 4 (<55%): CRISIS TURNAROUND STORIES
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, -- campaignId (diagnostic_test_completed)
  2, -- sequenceOrder (Email 2)
  4, -- performanceTier (<55%)
  3, -- delayDays (Day 3)
  'URGENT: How We Saved Students Scoring Below 55% ({{studentName}}\'s Turnaround Plan)',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Crisis Intervention Success</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #ff6b6b 0%, #c92a2a 100%); padding: 40px 30px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">🚨 Crisis Intervention: Real Turnarounds</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">Dear {{parentName}},</p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                {{studentName}}\'s diagnostic score of <strong>{{testScore}}%</strong> is a red flag. This isn\'t about "doing better"—this is about preventing academic crisis.
              </p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                But I\'ve seen worse scores turn into success stories. Let me show you:
              </p>
              
              <!-- Success Story 1 -->
              <div style="background-color: #fff5f5; border-left: 4px solid #c92a2a; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #c92a2a;">Brandon W. (Diagnostic: 48%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Failing every math test. His parents were considering dropping him to Foundation level. We put him in <strong>Elite 1-on-1 intensive</strong> (3 sessions/week). <strong>6 months later: 72% on school exam.</strong> His mother cried when she saw the results. She said: <em>\'You saved my son\'s future.\'</em>"
                </p>
              </div>
              
              <!-- Success Story 2 -->
              <div style="background-color: #fff5f5; border-left: 4px solid #c92a2a; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #c92a2a;">Melissa C. (Diagnostic: 42%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Couldn\'t do basic fractions or multiplication. School recommended special needs assessment. We started with <strong>Elite 1-on-1 foundational rebuild</strong>. <strong>8 months later: 68% on PSLE prelim.</strong> Her father: <em>\'SCHROOL didn\'t give up when everyone else did.\'</em>"
                </p>
              </div>
              
              <!-- Success Story 3 -->
              <div style="background-color: #fff5f5; border-left: 4px solid #c92a2a; padding: 20px; margin: 0 0 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #c92a2a;">Ryan L. (Diagnostic: 51%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Math anxiety so severe he refused to open textbooks. We used <strong>Elite 1-on-1 with confidence-building focus</strong>. <strong>5 months later: 75% on school exam + renewed confidence.</strong> His mother: <em>\'Ryan actually enjoys math now. I didn\'t think that was possible.\'</em>"
                </p>
              </div>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                <strong>What do these turnarounds have in common?</strong>
              </p>
              
              <ul style="margin: 0 0 30px; padding-left: 20px; font-size: 16px; line-height: 1.8; color: #333333;">
                <li><strong>Elite 1-on-1 intensive:</strong> No group classes. 100% personalized attention on YOUR child\'s specific gaps.</li>
                <li><strong>Foundational rebuild:</strong> We go back to basics—even primary 1/2 concepts if needed—and rebuild properly.</li>
                <li><strong>3 sessions/week minimum:</strong> Crisis intervention requires intensity. Weekly sessions won\'t cut it.</li>
                <li><strong>Psychological support:</strong> We address math anxiety, build confidence, restore self-belief.</li>
              </ul>
              
              <!-- Critical Warning Box -->
              <div style="background-color: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 0 0 30px; border-radius: 6px;">
                <p style="margin: 0 0 15px; font-size: 18px; line-height: 1.6; color: #991b1b; font-weight: bold;">
                  🚨 CRITICAL TIMELINE:
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #991b1b;">
                  • <strong>If we start now:</strong> 6-8 months to reach passing grade<br>
                  • <strong>If we wait 3 months:</strong> 12-15 months to reach passing grade<br>
                  • <strong>If we wait 6 months:</strong> May be too late for PSLE/O-levels
                </p>
                <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #991b1b;">
                  Every week matters. This is not exaggeration—this is mathematics.
                </p>
              </div>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                {{studentName}}\'s diagnostic showed critical gaps{{#if weakTopics}} in: <strong>{{weakTopics}}</strong>{{/if}}. We need to act immediately.
              </p>
              
              <p style="margin: 0 0 30px; font-size: 16px; line-height: 1.6; color: #333333;">
                <strong>Recommended: Elite 1-on-1 Intensive (3 sessions/week)</strong><br>
                Investment: $5,994/term | Expected timeline: 6-8 months to passing grade
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                <tr>
                  <td align="center">
                    <a href="https://schrool.com/elite-enrollment?intensive=true" style="display: inline-block; padding: 20px 60px; background: linear-gradient(135deg, #ff6b6b 0%, #c92a2a 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 22px; font-weight: bold; box-shadow: 0 6px 12px rgba(201, 42, 42, 0.4);">
                      ENROLL {{studentName}} NOW
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0 0 10px; font-size: 14px; line-height: 1.6; color: #666666; text-align: center;">
                <strong>Emergency slots available:</strong> We reserve 3 spots/month for crisis intervention cases.
              </p>
              
              <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                This is urgent. Call <strong>+65 8123 4567</strong> NOW to speak with our crisis intervention specialist.
              </p>
              
              <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #333333;">
                With urgency,<br>
                <strong>Dr. Michael Lim</strong><br>
                Director of Crisis Intervention<br>
                SCHROOL Learning Center<br>
                Former MOE Master Teacher
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #666666;">
                <strong>SCHROOL</strong> | Crisis Intervention & Academic Recovery<br>
                123 Education Hub, #05-67, Singapore 123456
              </p>
              <p style="margin: 0; font-size: 12px; color: #999999;">
                <a href="{{unsubscribeLink}}" style="color: #999999; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>',
  'Dear {{parentName}},

{{studentName}}\'s diagnostic score of {{testScore}}% is a red flag. This isn\'t about "doing better"—this is about preventing academic crisis.

But I\'ve seen worse scores turn into success stories. Let me show you:

BRANDON W. (Diagnostic: 48%)
Failing every math test. His parents were considering dropping him to Foundation level. We put him in Elite 1-on-1 intensive (3 sessions/week). 6 MONTHS LATER: 72% on school exam. His mother cried when she saw the results. She said: "You saved my son\'s future."

MELISSA C. (Diagnostic: 42%)
Couldn\'t do basic fractions or multiplication. School recommended special needs assessment. We started with Elite 1-on-1 foundational rebuild. 8 MONTHS LATER: 68% on PSLE prelim. Her father: "SCHROOL didn\'t give up when everyone else did."

RYAN L. (Diagnostic: 51%)
Math anxiety so severe he refused to open textbooks. We used Elite 1-on-1 with confidence-building focus. 5 MONTHS LATER: 75% on school exam + renewed confidence. His mother: "Ryan actually enjoys math now. I didn\'t think that was possible."

WHAT DO THESE TURNAROUNDS HAVE IN COMMON?

• Elite 1-on-1 intensive: No group classes. 100% personalized attention on YOUR child\'s specific gaps.
• Foundational rebuild: We go back to basics—even primary 1/2 concepts if needed—and rebuild properly.
• 3 sessions/week minimum: Crisis intervention requires intensity. Weekly sessions won\'t cut it.
• Psychological support: We address math anxiety, build confidence, restore self-belief.

🚨 CRITICAL TIMELINE:
• If we start now: 6-8 months to reach passing grade
• If we wait 3 months: 12-15 months to reach passing grade
• If we wait 6 months: May be too late for PSLE/O-levels

Every week matters. This is not exaggeration—this is mathematics.

{{studentName}}\'s diagnostic showed critical gaps{{#if weakTopics}} in: {{weakTopics}}{{/if}}. We need to act immediately.

RECOMMENDED: Elite 1-on-1 Intensive (3 sessions/week)
Investment: $5,994/term | Expected timeline: 6-8 months to passing grade

ENROLL NOW: https://schrool.com/elite-enrollment?intensive=true

Emergency slots available: We reserve 3 spots/month for crisis intervention cases.

This is urgent. Call +65 8123 4567 NOW to speak with our crisis intervention specialist.

With urgency,
Dr. Michael Lim
Director of Crisis Intervention
SCHROOL Learning Center
Former MOE Master Teacher

---
SCHROOL | Crisis Intervention & Academic Recovery
123 Education Hub, #05-67, Singapore 123456
Unsubscribe: {{unsubscribeLink}}',
  1 -- enabled
);
