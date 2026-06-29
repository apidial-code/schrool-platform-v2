-- ============================================================================
-- INITIAL EMAIL TEMPLATES (Email 0 - Sent within 72 hours of test completion)
-- 4 versions based on performance tier
-- ============================================================================

-- First, create the email campaign
INSERT INTO emailCampaigns (name, description, triggerEvent, enabled)
VALUES (
  'Diagnostic Test Follow-up',
  '7-email sequence based on student performance in diagnostic test',
  'diagnostic_test_completed',
  1
);

-- Get the campaign ID (assuming it's 1, adjust if needed)
SET @campaignId = LAST_INSERT_ID();

-- ============================================================================
-- TIER 1: 85%+ (Excellent Performance)
-- ============================================================================

INSERT INTO emailSequences (
  campaignId, 
  sequenceOrder, 
  delayDays, 
  subject, 
  bodyHtml, 
  bodyText, 
  enabled
) VALUES (
  @campaignId,
  0, -- Initial email
  0, -- Send immediately (within 1 hour)
  'Excellent News About {{studentName}}''s Math Assessment! 🌟',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .score-badge { background: #10b981; color: white; padding: 15px 30px; border-radius: 50px; font-size: 24px; font-weight: bold; display: inline-block; margin: 20px 0; }
    .cta-button { background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .highlight { background: #dbeafe; padding: 15px; border-left: 4px solid #2563eb; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎉 Outstanding Achievement!</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p><strong>Congratulations!</strong> {{studentName}} has demonstrated exceptional mathematical ability in our diagnostic assessment.</p>
      
      <div style="text-align: center;">
        <div class="score-badge">{{testScore}}%</div>
        <p style="color: #10b981; font-weight: bold; font-size: 18px;">EXCELLENT PERFORMANCE</p>
      </div>
      
      <p>{{studentName}} scored in the <strong>top performance tier</strong>, placing them among students who show advanced problem-solving skills and deep conceptual understanding.</p>
      
      <div class="highlight">
        <h3>What This Means:</h3>
        <ul>
          <li>✅ Strong foundational knowledge across all topics</li>
          <li>✅ Advanced problem-solving capabilities</li>
          <li>✅ Ready for challenging, competition-level mathematics</li>
          <li>✅ Potential for accelerated learning pathways</li>
        </ul>
      </div>
      
      <h3>Areas of Excellence:</h3>
      <p>{{studentName}} demonstrated particularly strong skills in most areas. {{#if weakTopics}}We noticed minor opportunities to polish skills in: <strong>{{weakTopics}}</strong>. With targeted practice, these can quickly become strengths too.{{/if}}</p>
      
      <h3>Recommended Next Steps:</h3>
      <p>Students at this level thrive with:</p>
      <ol>
        <li><strong>Challenge and Enrichment:</strong> Problems that push beyond grade-level curriculum</li>
        <li><strong>Competition Preparation:</strong> Training for mathematics olympiads and contests</li>
        <li><strong>Personalized Mentoring:</strong> One-on-one guidance from expert mathematics educators</li>
        <li><strong>Advanced Problem-Solving:</strong> Exposure to university-level concepts adapted for their age</li>
      </ol>
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">🏆 SCHROOL Elite Program</h3>
        <p>Our <strong>Elite Program</strong> is specifically designed for high-achieving students like {{studentName}}. It includes:</p>
        <ul>
          <li>24+ weeks of personalized 1-on-1 instruction</li>
          <li>Dedicated mathematics teacher assigned to {{studentName}}</li>
          <li>Twice-weekly live Zoom sessions (1 hour each)</li>
          <li>Competition-level problem sets and olympiad preparation</li>
          <li>Parent access to internal messaging with teacher</li>
          <li>Progress monitoring and adaptive curriculum</li>
        </ul>
        <p><strong>Investment:</strong> $5,584 upfront (SAVE $410) or $5,994 payment plan</p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Explore Elite Program →</a>
      </div>
      
      <p>Over the next few days, I''ll send you specific strategies and resources to help {{studentName}} continue excelling. Tomorrow, you''ll receive actionable steps you can implement immediately.</p>
      
      <p>If you have any questions about {{studentName}}''s results or our programs, simply reply to this email. I personally read and respond to every message.</p>
      
      <p>Congratulations again on {{studentName}}''s outstanding performance!</p>
      
      <p>Warm regards,<br>
      <strong>The SCHROOL Team</strong><br>
      📞 1800 SCHROOL<br>
      🌐 <a href="https://schrool.com">www.schrool.com</a></p>
    </div>
    
    <div class="footer">
      <p>You''re receiving this email because {{studentName}} completed the SCHROOL diagnostic assessment.</p>
      <p><a href="{{unsubscribeLink}}">Unsubscribe</a> | <a href="https://schrool.com/privacy">Privacy Policy</a></p>
    </div>
  </div>
</body>
</html>',
  'Hi {{parentName}},

Congratulations! {{studentName}} has demonstrated exceptional mathematical ability in our diagnostic assessment.

SCORE: {{testScore}}% - EXCELLENT PERFORMANCE

{{studentName}} scored in the top performance tier, placing them among students who show advanced problem-solving skills and deep conceptual understanding.

What This Means:
- Strong foundational knowledge across all topics
- Advanced problem-solving capabilities
- Ready for challenging, competition-level mathematics
- Potential for accelerated learning pathways

Areas of Excellence:
{{studentName}} demonstrated particularly strong skills in most areas. {{#if weakTopics}}We noticed minor opportunities to polish skills in: {{weakTopics}}. With targeted practice, these can quickly become strengths too.{{/if}}

Recommended Next Steps:
Students at this level thrive with:
1. Challenge and Enrichment: Problems that push beyond grade-level curriculum
2. Competition Preparation: Training for mathematics olympiads and contests
3. Personalized Mentoring: One-on-one guidance from expert mathematics educators
4. Advanced Problem-Solving: Exposure to university-level concepts adapted for their age

SCHROOL Elite Program:
Our Elite Program is specifically designed for high-achieving students like {{studentName}}. It includes:
- 24+ weeks of personalized 1-on-1 instruction
- Dedicated mathematics teacher assigned to {{studentName}}
- Twice-weekly live Zoom sessions (1 hour each)
- Competition-level problem sets and olympiad preparation
- Parent access to internal messaging with teacher
- Progress monitoring and adaptive curriculum

Investment: $5,584 upfront (SAVE $410) or $5,994 payment plan
Enroll: https://schrool.com/enroll/elite

Over the next few days, I''ll send you specific strategies and resources to help {{studentName}} continue excelling. Tomorrow, you''ll receive actionable steps you can implement immediately.

If you have any questions about {{studentName}}''s results or our programs, simply reply to this email.

Congratulations again on {{studentName}}''s outstanding performance!

Warm regards,
The SCHROOL Team
1800 SCHROOL
www.schrool.com

---
You''re receiving this email because {{studentName}} completed the SCHROOL diagnostic assessment.
Unsubscribe: {{unsubscribeLink}} | Privacy: https://schrool.com/privacy',
  1
);

-- ============================================================================
-- TIER 2: 70-84% (Good Performance)
-- ============================================================================

INSERT INTO emailSequences (
  campaignId, 
  sequenceOrder, 
  delayDays, 
  subject, 
  bodyHtml, 
  bodyText, 
  enabled
) VALUES (
  @campaignId,
  0,
  0,
  'Good Progress for {{studentName}} - Here''s What''s Next 📊',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .score-badge { background: #3b82f6; color: white; padding: 15px 30px; border-radius: 50px; font-size: 24px; font-weight: bold; display: inline-block; margin: 20px 0; }
    .cta-button { background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .highlight { background: #dbeafe; padding: 15px; border-left: 4px solid #2563eb; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✨ Solid Foundation with Room to Excel!</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Thank you for having {{studentName}} complete our diagnostic assessment. The results show <strong>good foundational understanding</strong> with clear opportunities for growth.</p>
      
      <div style="text-align: center;">
        <div class="score-badge">{{testScore}}%</div>
        <p style="color: #3b82f6; font-weight: bold; font-size: 18px;">GOOD PERFORMANCE</p>
      </div>
      
      <p>{{studentName}} demonstrates solid grasp of core concepts, which is an excellent foundation to build upon. With targeted support in specific areas, they can quickly move to the next level.</p>
      
      <div class="highlight">
        <h3>What This Means:</h3>
        <ul>
          <li>✅ Core mathematical concepts understood</li>
          <li>✅ Ready for structured skill development</li>
          <li>✅ Specific areas identified for improvement</li>
          <li>✅ High potential for rapid progress</li>
        </ul>
      </div>
      
      <h3>Areas of Strength:</h3>
      <p>{{studentName}} showed competence across multiple topics, indicating a solid mathematical foundation.</p>
      
      <h3>Opportunities for Growth:</h3>
      <p>{{#if weakTopics}}We identified specific areas where focused practice will yield significant improvement: <strong>{{weakTopics}}</strong>. These are common challenge areas, and with the right approach, {{studentName}} can master them quickly.{{else}}With consistent practice and guidance, {{studentName}} can strengthen all areas and move toward advanced problem-solving.{{/if}}</p>
      
      <h3>Recommended Next Steps:</h3>
      <p>Students at this level benefit most from:</p>
      <ol>
        <li><strong>Targeted Practice:</strong> Focus on specific weak areas with structured exercises</li>
        <li><strong>Concept Reinforcement:</strong> Deepen understanding of foundational topics</li>
        <li><strong>Regular Feedback:</strong> Consistent assessment and course correction</li>
        <li><strong>Confidence Building:</strong> Celebrate progress to maintain motivation</li>
      </ol>
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">📚 SCHROOL Programs for {{studentName}}</h3>
        
        <h4>Option 1: Standard Program (Self-Paced)</h4>
        <ul>
          <li>12 months access to all course materials</li>
          <li>Self-paced video lessons and exercises</li>
          <li>Progress tracking and performance records</li>
          <li>3 months phone tutor support (30 mins/week, Wed 18:00-19:00)</li>
        </ul>
        <p><strong>Investment:</strong> $997 upfront (SAVE $191) or $1,188 payment plan</p>
        <a href="https://schrool.com/enroll/standard" class="cta-button">Explore Standard Program →</a>
        
        <h4 style="margin-top: 30px;">Option 2: Elite Program (Personalized 1-on-1)</h4>
        <ul>
          <li>24+ weeks of personalized instruction</li>
          <li>Dedicated teacher assigned to {{studentName}}</li>
          <li>Twice-weekly live Zoom sessions (1 hour each)</li>
          <li>Customized curriculum targeting weak areas</li>
          <li>Parent-teacher messaging access</li>
        </ul>
        <p><strong>Investment:</strong> $5,584 upfront (SAVE $410) or $5,994 payment plan</p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Explore Elite Program →</a>
      </div>
      
      <p>Over the next few days, I''ll send you specific strategies and free resources to help {{studentName}} improve. Tomorrow, you''ll receive actionable steps you can start immediately.</p>
      
      <p>If you have questions about {{studentName}}''s results or which program is right for them, simply reply to this email.</p>
      
      <p>Looking forward to supporting {{studentName}}''s mathematical journey!</p>
      
      <p>Warm regards,<br>
      <strong>The SCHROOL Team</strong><br>
      📞 1800 SCHROOL<br>
      🌐 <a href="https://schrool.com">www.schrool.com</a></p>
    </div>
    
    <div class="footer">
      <p>You''re receiving this email because {{studentName}} completed the SCHROOL diagnostic assessment.</p>
      <p><a href="{{unsubscribeLink}}">Unsubscribe</a> | <a href="https://schrool.com/privacy">Privacy Policy</a></p>
    </div>
  </div>
</body>
</html>',
  'Hi {{parentName}},

Thank you for having {{studentName}} complete our diagnostic assessment. The results show good foundational understanding with clear opportunities for growth.

SCORE: {{testScore}}% - GOOD PERFORMANCE

{{studentName}} demonstrates solid grasp of core concepts, which is an excellent foundation to build upon. With targeted support in specific areas, they can quickly move to the next level.

What This Means:
- Core mathematical concepts understood
- Ready for structured skill development
- Specific areas identified for improvement
- High potential for rapid progress

Areas of Strength:
{{studentName}} showed competence across multiple topics, indicating a solid mathematical foundation.

Opportunities for Growth:
{{#if weakTopics}}We identified specific areas where focused practice will yield significant improvement: {{weakTopics}}. These are common challenge areas, and with the right approach, {{studentName}} can master them quickly.{{else}}With consistent practice and guidance, {{studentName}} can strengthen all areas and move toward advanced problem-solving.{{/if}}

Recommended Next Steps:
Students at this level benefit most from:
1. Targeted Practice: Focus on specific weak areas with structured exercises
2. Concept Reinforcement: Deepen understanding of foundational topics
3. Regular Feedback: Consistent assessment and course correction
4. Confidence Building: Celebrate progress to maintain motivation

SCHROOL Programs for {{studentName}}:

Option 1: Standard Program (Self-Paced)
- 12 months access to all course materials
- Self-paced video lessons and exercises
- Progress tracking and performance records
- 3 months phone tutor support (30 mins/week, Wed 18:00-19:00)
Investment: $997 upfront (SAVE $191) or $1,188 payment plan
Enroll: https://schrool.com/enroll/standard

Option 2: Elite Program (Personalized 1-on-1)
- 24+ weeks of personalized instruction
- Dedicated teacher assigned to {{studentName}}
- Twice-weekly live Zoom sessions (1 hour each)
- Customized curriculum targeting weak areas
- Parent-teacher messaging access
Investment: $5,584 upfront (SAVE $410) or $5,994 payment plan
Enroll: https://schrool.com/enroll/elite

Over the next few days, I''ll send you specific strategies and free resources to help {{studentName}} improve. Tomorrow, you''ll receive actionable steps you can start immediately.

If you have questions about {{studentName}}''s results or which program is right for them, simply reply to this email.

Looking forward to supporting {{studentName}}''s mathematical journey!

Warm regards,
The SCHROOL Team
1800 SCHROOL
www.schrool.com

---
You''re receiving this email because {{studentName}} completed the SCHROOL diagnostic assessment.
Unsubscribe: {{unsubscribeLink}} | Privacy: https://schrool.com/privacy',
  1
);

-- (Tier 3 and Tier 4 emails continue in next file due to length...)
