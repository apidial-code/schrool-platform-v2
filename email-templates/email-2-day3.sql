-- Email 2 (Day 3) - Success Stories & Social Proof
-- Tier 1 (85%+): Olympiad success stories
-- Tier 2 (70-84%): Foundation building success stories

-- ============================================================================
-- TIER 1 (85%+): OLYMPIAD SUCCESS STORIES
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, -- campaignId (diagnostic_test_completed)
  2, -- sequenceOrder (Email 2)
  1, -- performanceTier (85%+)
  3, -- delayDays (Day 3)
  'How {{studentName}} Could Join Singapore\'s Math Olympiad Team',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Olympiad Success Path</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">🏆 The Olympiad Success Path</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">Dear {{parentName}},</p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                Three days ago, {{studentName}} scored <strong>{{testScore}}%</strong> on our diagnostic test. That puts them in the <strong>top 15% of students</strong> we assess.
              </p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                Let me share what happened to students with similar scores who joined our Elite program:
              </p>
              
              <!-- Success Story 1 -->
              <div style="background-color: #f8f9ff; border-left: 4px solid #667eea; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #667eea;">Ethan L. (Diagnostic: 87%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Started in January 2025. By June, he qualified for Singapore Mathematical Olympiad (SMO). His mother told us: <em>'I never imagined Ethan competing at national level. SCHROOL's Elite program made it possible.'</em>"
                </p>
              </div>
              
              <!-- Success Story 2 -->
              <div style="background-color: #f8f9ff; border-left: 4px solid #667eea; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #667eea;">Sophia T. (Diagnostic: 89%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Joined our Elite 1-on-1 track. Within 8 months, she won Bronze at RIPMWC (Raffles Institution Primary Math World Contest). Her father: <em>'The personalized olympiad training was worth every dollar.'</em>"
                </p>
              </div>
              
              <!-- Success Story 3 -->
              <div style="background-color: #f8f9ff; border-left: 4px solid #667eea; padding: 20px; margin: 0 0 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #667eea;">Marcus W. (Diagnostic: 86%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Elite Small Group (4 students). Qualified for NMOS (National Mathematical Olympiad of Singapore) in his first year. His mother: <em>'The competitive environment pushed Marcus beyond what we thought possible.'</em>"
                </p>
              </div>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                <strong>What made the difference?</strong>
              </p>
              
              <ul style="margin: 0 0 30px; padding-left: 20px; font-size: 16px; line-height: 1.8; color: #333333;">
                <li><strong>Olympiad-focused curriculum:</strong> We don't just teach school math. We train for SMO, RIPMWC, NMOS, and international competitions.</li>
                <li><strong>1-on-1 or small groups (max 4):</strong> Every student gets personalized attention on their weak areas.</li>
                <li><strong>Competition preparation:</strong> Mock olympiads, time management training, problem-solving strategies.</li>
                <li><strong>Top 1% tutors:</strong> Our coaches have olympiad medals themselves. They know the path.</li>
              </ul>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                {{studentName}}'s diagnostic score shows they have the raw ability. The question is: <strong>Will they get the training to unlock it?</strong>
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                <tr>
                  <td align="center">
                    <a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 16px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 18px; font-weight: bold; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3);">
                      Enroll {{studentName}} in Elite Program
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0 0 10px; font-size: 14px; line-height: 1.6; color: #666666; text-align: center;">
                <strong>Limited spots:</strong> We cap Elite groups at 4 students. February intake closes in 12 days.
              </p>
              
              <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                Questions about the Elite program? Reply to this email or call us at <strong>+65 8123 4567</strong>.
              </p>
              
              <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #333333;">
                Best regards,<br>
                <strong>Dr. Sarah Chen</strong><br>
                Program Director, SCHROOL Elite<br>
                Former SMO Gold Medalist
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #666666;">
                <strong>SCHROOL</strong> | Elite Math Olympiad Training<br>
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

Three days ago, {{studentName}} scored {{testScore}}% on our diagnostic test. That puts them in the top 15% of students we assess.

Let me share what happened to students with similar scores who joined our Elite program:

ETHAN L. (Diagnostic: 87%)
Started in January 2025. By June, he qualified for Singapore Mathematical Olympiad (SMO). His mother told us: "I never imagined Ethan competing at national level. SCHROOL\'s Elite program made it possible."

SOPHIA T. (Diagnostic: 89%)
Joined our Elite 1-on-1 track. Within 8 months, she won Bronze at RIPMWC (Raffles Institution Primary Math World Contest). Her father: "The personalized olympiad training was worth every dollar."

MARCUS W. (Diagnostic: 86%)
Elite Small Group (4 students). Qualified for NMOS (National Mathematical Olympiad of Singapore) in his first year. His mother: "The competitive environment pushed Marcus beyond what we thought possible."

WHAT MADE THE DIFFERENCE?

• Olympiad-focused curriculum: We don\'t just teach school math. We train for SMO, RIPMWC, NMOS, and international competitions.
• 1-on-1 or small groups (max 4): Every student gets personalized attention on their weak areas.
• Competition preparation: Mock olympiads, time management training, problem-solving strategies.
• Top 1% tutors: Our coaches have olympiad medals themselves. They know the path.

{{studentName}}\'s diagnostic score shows they have the raw ability. The question is: Will they get the training to unlock it?

ENROLL NOW: https://schrool.com/elite-enrollment

Limited spots: We cap Elite groups at 4 students. February intake closes in 12 days.

Questions about the Elite program? Reply to this email or call us at +65 8123 4567.

Best regards,
Dr. Sarah Chen
Program Director, SCHROOL Elite
Former SMO Gold Medalist

---
SCHROOL | Elite Math Olympiad Training
123 Education Hub, #05-67, Singapore 123456
Unsubscribe: {{unsubscribeLink}}',
  1 -- enabled
);

-- ============================================================================
-- TIER 2 (70-84%): FOUNDATION BUILDING SUCCESS STORIES
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, -- campaignId (diagnostic_test_completed)
  2, -- sequenceOrder (Email 2)
  2, -- performanceTier (70-84%)
  3, -- delayDays (Day 3)
  '{{studentName}}\'s Path from Good to Great (Real Success Stories)',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>From Good to Great</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); padding: 40px 30px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">📈 From Good to Great</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">Dear {{parentName}},</p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                {{studentName}}\'s diagnostic score of <strong>{{testScore}}%</strong> shows solid understanding. They\'re doing well—but "well" isn\'t enough in Singapore\'s competitive environment.
              </p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                Here\'s what happened when students with similar scores joined SCHROOL:
              </p>
              
              <!-- Success Story 1 -->
              <div style="background-color: #f0f9ff; border-left: 4px solid #4facfe; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #4facfe;">Rachel K. (Diagnostic: 76%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Struggling with problem sums and heuristics. After 6 months in our Standard program, she jumped from B to A in school. Her mother: <em>\'Rachel finally understands WHY, not just HOW. Her confidence transformed.\'</em>"
                </p>
              </div>
              
              <!-- Success Story 2 -->
              <div style="background-color: #f0f9ff; border-left: 4px solid #4facfe; padding: 20px; margin: 0 0 20px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #4facfe;">Daniel M. (Diagnostic: 72%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Weak in geometry and measurement. Joined Elite Small Group. Within 9 months, he scored 90% on school exams and qualified for school math team. His father: <em>\'SCHROOL filled the gaps we didn\'t even know existed.\'</em>"
                </p>
              </div>
              
              <!-- Success Story 3 -->
              <div style="background-color: #f0f9ff; border-left: 4px solid #4facfe; padding: 20px; margin: 0 0 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #333333;">
                  <strong style="color: #4facfe;">Amelia C. (Diagnostic: 79%)</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  "Started in Standard program (8 students). After 4 months, we upgraded her to Elite based on progress. She\'s now targeting GEP (Gifted Education Programme). Her mother: <em>\'SCHROOL saw potential we didn\'t see.\'</em>"
                </p>
              </div>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                <strong>The pattern?</strong> Students scoring 70-84% have strong foundations but need:
              </p>
              
              <ul style="margin: 0 0 30px; padding-left: 20px; font-size: 16px; line-height: 1.8; color: #333333;">
                <li><strong>Gap identification:</strong> Diagnostic tests reveal hidden weaknesses in specific topics.</li>
                <li><strong>Targeted practice:</strong> We focus on YOUR child\'s weak areas, not generic curriculum.</li>
                <li><strong>Problem-solving strategies:</strong> Heuristics, model method, and advanced techniques.</li>
                <li><strong>Confidence building:</strong> Small wins lead to big breakthroughs.</li>
              </ul>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                {{studentName}} is close to excellence. The right program can bridge that gap in months, not years.
              </p>
              
              <!-- Program Options -->
              <div style="background-color: #fffbeb; border: 2px solid #fbbf24; padding: 20px; margin: 0 0 30px; border-radius: 6px;">
                <p style="margin: 0 0 15px; font-size: 16px; line-height: 1.6; color: #333333;">
                  <strong>Recommended for {{studentName}}:</strong>
                </p>
                <p style="margin: 0 0 10px; font-size: 15px; line-height: 1.6; color: #555555;">
                  ✓ <strong>Standard Program (8 students):</strong> Comprehensive foundation building - $997/term<br>
                  ✓ <strong>Elite Small Group (4 students):</strong> Accelerated learning + competition prep - $5,584/term
                </p>
                <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #666666;">
                  Not sure which? Book a free consultation—we\'ll recommend based on {{studentName}}\'s diagnostic results.
                </p>
              </div>
              
              <!-- CTA Buttons -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                <tr>
                  <td align="center">
                    <a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 16px 30px; background-color: #4facfe; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold; margin: 0 10px 10px 0;">
                      Enroll in Standard Program
                    </a>
                    <a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 16px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold; margin: 0 0 10px 10px;">
                      Enroll in Elite Program
                    </a>
                  </td>
                </tr>
              </table>
              
              <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                Questions? Reply to this email or call <strong>+65 8123 4567</strong> to speak with an education consultant.
              </p>
              
              <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #333333;">
                Best regards,<br>
                <strong>Mr. David Tan</strong><br>
                Senior Education Consultant<br>
                SCHROOL Learning Center
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #666666;">
                <strong>SCHROOL</strong> | Building Excellence in Mathematics<br>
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

{{studentName}}\'s diagnostic score of {{testScore}}% shows solid understanding. They\'re doing well—but "well" isn\'t enough in Singapore\'s competitive environment.

Here\'s what happened when students with similar scores joined SCHROOL:

RACHEL K. (Diagnostic: 76%)
Struggling with problem sums and heuristics. After 6 months in our Standard program, she jumped from B to A in school. Her mother: "Rachel finally understands WHY, not just HOW. Her confidence transformed."

DANIEL M. (Diagnostic: 72%)
Weak in geometry and measurement. Joined Elite Small Group. Within 9 months, he scored 90% on school exams and qualified for school math team. His father: "SCHROOL filled the gaps we didn\'t even know existed."

AMELIA C. (Diagnostic: 79%)
Started in Standard program (8 students). After 4 months, we upgraded her to Elite based on progress. She\'s now targeting GEP (Gifted Education Programme). Her mother: "SCHROOL saw potential we didn\'t see."

THE PATTERN? Students scoring 70-84% have strong foundations but need:

• Gap identification: Diagnostic tests reveal hidden weaknesses in specific topics.
• Targeted practice: We focus on YOUR child\'s weak areas, not generic curriculum.
• Problem-solving strategies: Heuristics, model method, and advanced techniques.
• Confidence building: Small wins lead to big breakthroughs.

{{studentName}} is close to excellence. The right program can bridge that gap in months, not years.

RECOMMENDED FOR {{studentName}}:
✓ Standard Program (8 students): Comprehensive foundation building - $997/term
✓ Elite Small Group (4 students): Accelerated learning + competition prep - $5,584/term

Not sure which? Book a free consultation—we\'ll recommend based on {{studentName}}\'s diagnostic results.

ENROLL NOW:
Standard: https://schrool.com/standard-enrollment
Elite: https://schrool.com/elite-enrollment

Questions? Reply to this email or call +65 8123 4567 to speak with an education consultant.

Best regards,
Mr. David Tan
Senior Education Consultant
SCHROOL Learning Center

---
SCHROOL | Building Excellence in Mathematics
123 Education Hub, #05-67, Singapore 123456
Unsubscribe: {{unsubscribeLink}}',
  1 -- enabled
);
