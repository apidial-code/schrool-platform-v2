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
-- ============================================================================
-- INITIAL EMAIL TEMPLATES - TIER 3 & 4
-- Continuation from initial-emails.sql
-- ============================================================================

-- ============================================================================
-- TIER 3: 55-69% (Needs Improvement)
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
  'Important Insights About {{studentName}}''s Math Skills 📋',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .score-badge { background: #f59e0b; color: white; padding: 15px 30px; border-radius: 50px; font-size: 24px; font-weight: bold; display: inline-block; margin: 20px 0; }
    .cta-button { background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .highlight { background: #fef3c7; padding: 15px; border-left: 4px solid #f59e0b; margin: 20px 0; }
    .action-box { background: #fffbeb; padding: 20px; border-radius: 8px; border: 2px solid #f59e0b; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>💡 Let''s Build a Stronger Foundation</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Thank you for having {{studentName}} complete our diagnostic assessment. The results provide valuable insights into where we can help.</p>
      
      <div style="text-align: center;">
        <div class="score-badge">{{testScore}}%</div>
        <p style="color: #f59e0b; font-weight: bold; font-size: 18px;">NEEDS ATTENTION</p>
      </div>
      
      <p>{{studentName}}''s score indicates some gaps in foundational concepts. <strong>The good news?</strong> These gaps are addressable, and with the right support, {{studentName}} can catch up and build confidence quickly.</p>
      
      <div class="highlight">
        <h3>What This Means:</h3>
        <ul>
          <li>⚠️ Foundational concepts need reinforcement</li>
          <li>✅ Specific areas identified for targeted intervention</li>
          <li>✅ Early identification means we can address gaps before they widen</li>
          <li>✅ With proper support, significant improvement is achievable</li>
        </ul>
      </div>
      
      <h3>Areas Requiring Attention:</h3>
      <p>{{#if weakTopics}}Our assessment identified these specific areas where {{studentName}} needs focused support: <strong>{{weakTopics}}</strong>. These are critical building blocks for future mathematical success.{{else}}{{studentName}} needs comprehensive support across multiple foundational topics to build confidence and competence.{{/if}}</p>
      
      <div class="action-box">
        <h3 style="color: #f59e0b; margin-top: 0;">🎯 Immediate Action Required</h3>
        <p><strong>Without intervention, these gaps will widen and make future math increasingly difficult.</strong> However, with structured support, {{studentName}} can:</p>
        <ul>
          <li>Fill knowledge gaps systematically</li>
          <li>Rebuild confidence in mathematics</li>
          <li>Catch up to grade level within months</li>
          <li>Develop problem-solving skills</li>
        </ul>
      </div>
      
      <h3>Recommended Approach:</h3>
      <p>Students at this level need:</p>
      <ol>
        <li><strong>Structured Curriculum:</strong> Step-by-step progression from basics to advanced</li>
        <li><strong>Regular Practice:</strong> Daily engagement with mathematics</li>
        <li><strong>Patient Guidance:</strong> Support that builds confidence, not frustration</li>
        <li><strong>Progress Monitoring:</strong> Regular assessment to ensure gaps are closing</li>
      </ol>
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">📚 SCHROOL Standard Program</h3>
        <p>Our <strong>Standard Program</strong> is designed for students who need to strengthen foundations at their own pace:</p>
        <ul>
          <li>12 months access to comprehensive course materials</li>
          <li>Self-paced video lessons starting from basics</li>
          <li>Practice exercises with instant feedback</li>
          <li>Progress tracking to monitor improvement</li>
          <li>3 months phone tutor support (30 mins/week, Wed 18:00-19:00)</li>
        </ul>
        <p><strong>Investment:</strong> $997 upfront (SAVE $191) or $1,188 payment plan</p>
        <a href="https://schrool.com/enroll/standard" class="cta-button">Start Building Foundation →</a>
        
        <h4 style="margin-top: 30px; color: #2563eb;">For Faster Results: Elite Program</h4>
        <p>If you want personalized attention and faster progress:</p>
        <ul>
          <li>24+ weeks of 1-on-1 instruction with dedicated teacher</li>
          <li>Twice-weekly live Zoom sessions tailored to {{studentName}}''s needs</li>
          <li>Customized curriculum targeting specific gaps</li>
          <li>Regular parent updates and teacher messaging</li>
        </ul>
        <p><strong>Investment:</strong> $5,584 upfront (SAVE $410) or $5,994 payment plan</p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Explore Elite Program →</a>
      </div>
      
      <p>Over the next few days, I''ll send you <strong>free resources and specific strategies</strong> you can use immediately to help {{studentName}}. Tomorrow, you''ll receive actionable steps to start closing these gaps.</p>
      
      <p><strong>The sooner we address these gaps, the easier it will be for {{studentName}} to succeed.</strong> If you have questions or want to discuss the best approach for {{studentName}}, simply reply to this email.</p>
      
      <p>We''re here to help {{studentName}} succeed.</p>
      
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

Thank you for having {{studentName}} complete our diagnostic assessment. The results provide valuable insights into where we can help.

SCORE: {{testScore}}% - NEEDS ATTENTION

{{studentName}}''s score indicates some gaps in foundational concepts. The good news? These gaps are addressable, and with the right support, {{studentName}} can catch up and build confidence quickly.

What This Means:
- Foundational concepts need reinforcement
- Specific areas identified for targeted intervention
- Early identification means we can address gaps before they widen
- With proper support, significant improvement is achievable

Areas Requiring Attention:
{{#if weakTopics}}Our assessment identified these specific areas where {{studentName}} needs focused support: {{weakTopics}}. These are critical building blocks for future mathematical success.{{else}}{{studentName}} needs comprehensive support across multiple foundational topics to build confidence and competence.{{/if}}

IMMEDIATE ACTION REQUIRED:
Without intervention, these gaps will widen and make future math increasingly difficult. However, with structured support, {{studentName}} can:
- Fill knowledge gaps systematically
- Rebuild confidence in mathematics
- Catch up to grade level within months
- Develop problem-solving skills

Recommended Approach:
Students at this level need:
1. Structured Curriculum: Step-by-step progression from basics to advanced
2. Regular Practice: Daily engagement with mathematics
3. Patient Guidance: Support that builds confidence, not frustration
4. Progress Monitoring: Regular assessment to ensure gaps are closing

SCHROOL Standard Program:
Our Standard Program is designed for students who need to strengthen foundations at their own pace:
- 12 months access to comprehensive course materials
- Self-paced video lessons starting from basics
- Practice exercises with instant feedback
- Progress tracking to monitor improvement
- 3 months phone tutor support (30 mins/week, Wed 18:00-19:00)
Investment: $997 upfront (SAVE $191) or $1,188 payment plan
Enroll: https://schrool.com/enroll/standard

For Faster Results: Elite Program
If you want personalized attention and faster progress:
- 24+ weeks of 1-on-1 instruction with dedicated teacher
- Twice-weekly live Zoom sessions tailored to {{studentName}}''s needs
- Customized curriculum targeting specific gaps
- Regular parent updates and teacher messaging
Investment: $5,584 upfront (SAVE $410) or $5,994 payment plan
Enroll: https://schrool.com/enroll/elite

Over the next few days, I''ll send you free resources and specific strategies you can use immediately to help {{studentName}}. Tomorrow, you''ll receive actionable steps to start closing these gaps.

The sooner we address these gaps, the easier it will be for {{studentName}} to succeed. If you have questions or want to discuss the best approach for {{studentName}}, simply reply to this email.

We''re here to help {{studentName}} succeed.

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
-- TIER 4: <55% (Critical - Requires Immediate Support)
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
  '🚨 Critical: {{studentName}} Needs Immediate Math Support',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .score-badge { background: #dc2626; color: white; padding: 15px 30px; border-radius: 50px; font-size: 24px; font-weight: bold; display: inline-block; margin: 20px 0; }
    .cta-button { background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .highlight { background: #fee2e2; padding: 15px; border-left: 4px solid #dc2626; margin: 20px 0; }
    .urgent-box { background: #fef2f2; padding: 20px; border-radius: 8px; border: 3px solid #dc2626; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>⚠️ Urgent: Let''s Get {{studentName}} Back on Track</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Thank you for having {{studentName}} complete our diagnostic assessment. I''m reaching out personally because the results indicate <strong>significant gaps</strong> in foundational mathematical concepts that require immediate attention.</p>
      
      <div style="text-align: center;">
        <div class="score-badge">{{testScore}}%</div>
        <p style="color: #dc2626; font-weight: bold; font-size: 18px;">REQUIRES IMMEDIATE SUPPORT</p>
      </div>
      
      <div class="urgent-box">
        <h3 style="color: #dc2626; margin-top: 0;">⏰ Time-Sensitive Situation</h3>
        <p><strong>{{studentName}} is falling significantly behind grade-level expectations.</strong> Without immediate intervention:</p>
        <ul>
          <li>❌ Gaps will continue widening, making catch-up increasingly difficult</li>
          <li>❌ Mathematical confidence will erode further</li>
          <li>❌ Future academic performance will be impacted</li>
          <li>❌ {{studentName}} may develop math anxiety and avoidance</li>
        </ul>
        <p style="color: #dc2626; font-weight: bold;">However, with the right support starting NOW, we can turn this around.</p>
      </div>
      
      <h3>Critical Areas Identified:</h3>
      <p>{{#if weakTopics}}{{studentName}} is struggling with fundamental concepts including: <strong>{{weakTopics}}</strong>. These are essential building blocks that must be mastered before progressing further.{{else}}{{studentName}} needs comprehensive support across all foundational mathematical topics. This requires systematic, patient instruction starting from basics.{{/if}}</p>
      
      <div class="highlight">
        <h3>What {{studentName}} Needs Right Now:</h3>
        <ul>
          <li>✅ <strong>Immediate, intensive intervention</strong> - Not self-paced, but guided instruction</li>
          <li>✅ <strong>1-on-1 personalized attention</strong> - Group settings won''t address individual gaps</li>
          <li>✅ <strong>Patient, expert guidance</strong> - Teacher who understands learning difficulties</li>
          <li>✅ <strong>Systematic foundation rebuilding</strong> - Starting from basics, no skipping steps</li>
          <li>✅ <strong>Regular progress monitoring</strong> - Weekly assessment to ensure improvement</li>
        </ul>
      </div>
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">🎯 SCHROOL Elite Program - Intensive Intervention</h3>
        <p><strong>For students at this level, we strongly recommend our Elite Program</strong> with intensive 1-on-1 support:</p>
        <ul>
          <li><strong>Dedicated mathematics teacher</strong> assigned exclusively to {{studentName}}</li>
          <li><strong>Twice-weekly live Zoom sessions</strong> (1 hour each) for 24+ weeks</li>
          <li><strong>Customized curriculum</strong> starting from {{studentName}}''s current level</li>
          <li><strong>Patient, encouraging instruction</strong> that rebuilds confidence</li>
          <li><strong>Weekly progress reports</strong> to parents</li>
          <li><strong>Direct parent-teacher messaging</strong> for ongoing communication</li>
        </ul>
        <p><strong>Investment:</strong> $5,584 upfront (SAVE $410) or $5,994 payment plan</p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Get Immediate Help for {{studentName}} →</a>
        
        <p style="margin-top: 20px;"><em>Note: While our Standard self-paced program is available, students at {{studentName}}''s level typically need the personalized attention and accountability that only 1-on-1 instruction provides.</em></p>
      </div>
      
      <h3>What Happens Next:</h3>
      <p>Over the next few days, I''ll send you:</p>
      <ol>
        <li><strong>Tomorrow:</strong> Immediate action steps you can take at home</li>
        <li><strong>Day 3:</strong> Free resources for the specific topics {{studentName}} struggles with</li>
        <li><strong>Day 5:</strong> Strategies to rebuild mathematical confidence</li>
      </ol>
      
      <p><strong>But please don''t wait.</strong> The sooner we start intensive support, the faster {{studentName}} can catch up. Every week of delay makes recovery harder.</p>
      
      <p>If you have questions or want to discuss {{studentName}}''s situation, <strong>please reply to this email immediately</strong>. I personally read and respond to every message, and I''m here to help.</p>
      
      <p>Let''s work together to get {{studentName}} back on track.</p>
      
      <p>With urgent concern and commitment to help,<br>
      <strong>The SCHROOL Team</strong><br>
      📞 1800 SCHROOL (call us now)<br>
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

Thank you for having {{studentName}} complete our diagnostic assessment. I''m reaching out personally because the results indicate significant gaps in foundational mathematical concepts that require immediate attention.

SCORE: {{testScore}}% - REQUIRES IMMEDIATE SUPPORT

TIME-SENSITIVE SITUATION:
{{studentName}} is falling significantly behind grade-level expectations. Without immediate intervention:
- Gaps will continue widening, making catch-up increasingly difficult
- Mathematical confidence will erode further
- Future academic performance will be impacted
- {{studentName}} may develop math anxiety and avoidance

However, with the right support starting NOW, we can turn this around.

Critical Areas Identified:
{{#if weakTopics}}{{studentName}} is struggling with fundamental concepts including: {{weakTopics}}. These are essential building blocks that must be mastered before progressing further.{{else}}{{studentName}} needs comprehensive support across all foundational mathematical topics. This requires systematic, patient instruction starting from basics.{{/if}}

What {{studentName}} Needs Right Now:
- Immediate, intensive intervention (not self-paced, but guided instruction)
- 1-on-1 personalized attention (group settings won''t address individual gaps)
- Patient, expert guidance (teacher who understands learning difficulties)
- Systematic foundation rebuilding (starting from basics, no skipping steps)
- Regular progress monitoring (weekly assessment to ensure improvement)

SCHROOL Elite Program - Intensive Intervention:
For students at this level, we strongly recommend our Elite Program with intensive 1-on-1 support:
- Dedicated mathematics teacher assigned exclusively to {{studentName}}
- Twice-weekly live Zoom sessions (1 hour each) for 24+ weeks
- Customized curriculum starting from {{studentName}}''s current level
- Patient, encouraging instruction that rebuilds confidence
- Weekly progress reports to parents
- Direct parent-teacher messaging for ongoing communication

Investment: $5,584 upfront (SAVE $410) or $5,994 payment plan
Enroll: https://schrool.com/enroll/elite

Note: While our Standard self-paced program is available, students at {{studentName}}''s level typically need the personalized attention and accountability that only 1-on-1 instruction provides.

What Happens Next:
Over the next few days, I''ll send you:
1. Tomorrow: Immediate action steps you can take at home
2. Day 3: Free resources for the specific topics {{studentName}} struggles with
3. Day 5: Strategies to rebuild mathematical confidence

But please don''t wait. The sooner we start intensive support, the faster {{studentName}} can catch up. Every week of delay makes recovery harder.

If you have questions or want to discuss {{studentName}}''s situation, please reply to this email immediately. I personally read and respond to every message, and I''m here to help.

Let''s work together to get {{studentName}} back on track.

With urgent concern and commitment to help,
The SCHROOL Team
1800 SCHROOL (call us now)
www.schrool.com

---
You''re receiving this email because {{studentName}} completed the SCHROOL diagnostic assessment.
Unsubscribe: {{unsubscribeLink}} | Privacy: https://schrool.com/privacy',
  1
);
-- ============================================================================
-- EMAIL 1 - DAY 1 (Sent 1 day after test completion)
-- 4 versions based on performance tier
-- Provides actionable strategies parents can implement immediately
-- ============================================================================

-- ============================================================================
-- TIER 1: 85%+ (Excellent Performance) - Email 1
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
  1, -- Email 1
  1, -- 1 day after initial email
  '3 Ways to Challenge {{studentName}} This Week 🚀',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .strategy-box { background: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981; margin: 20px 0; }
    .cta-button { background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .resource-link { background: #eff6ff; padding: 10px 15px; border-radius: 6px; display: inline-block; margin: 10px 0; text-decoration: none; color: #2563eb; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎯 Actionable Strategies for {{studentName}}</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Yesterday, I shared {{studentName}}''s excellent assessment results. Today, I want to give you <strong>three specific strategies</strong> you can implement this week to keep {{studentName}} challenged and engaged.</p>
      
      <h2>Strategy 1: The "Explain It Back" Method</h2>
      <div class="strategy-box">
        <p><strong>What to do:</strong> After {{studentName}} solves a challenging problem, ask them to explain their solution process to you as if you don''t understand mathematics.</p>
        
        <p><strong>Why it works:</strong> High-achieving students often solve problems intuitively without fully articulating their reasoning. Explaining forces them to organize their thinking and identify gaps in their own understanding.</p>
        
        <p><strong>How to implement:</strong></p>
        <ol>
          <li>Give {{studentName}} a problem slightly above their current level</li>
          <li>After they solve it, say: "That''s great! Now explain it to me like I''m in Year 3"</li>
          <li>Ask follow-up questions: "Why did you choose that method?" "Could you solve it differently?"</li>
          <li>Praise clear explanations, not just correct answers</li>
        </ol>
        
        <p><strong>Example problem for this week:</strong> "If you multiply two numbers and get 72, and one number is 3 more than the other, what are the two numbers?" (Answer: 8 and 9)</p>
      </div>
      
      <h2>Strategy 2: Weekly "Challenge Problem" Ritual</h2>
      <div class="strategy-box">
        <p><strong>What to do:</strong> Dedicate 30 minutes every Saturday morning to a single challenging problem that requires creative thinking.</p>
        
        <p><strong>Why it works:</strong> High achievers need problems that can''t be solved with memorized procedures. These build perseverance and creative problem-solving.</p>
        
        <p><strong>How to implement:</strong></p>
        <ol>
          <li>Choose a problem from mathematics olympiad resources (see links below)</li>
          <li>Give {{studentName}} 30 minutes with no interruptions</li>
          <li>If stuck, provide hints, not answers</li>
          <li>Discuss multiple solution approaches afterward</li>
          <li>Celebrate effort and creative thinking, not just correct answers</li>
        </ol>
        
        <p><strong>Free resources:</strong></p>
        <a href="https://www.amt.edu.au/mathematics-competitions" class="resource-link">Australian Mathematics Trust - Sample Problems</a><br>
        <a href="https://www.mathkangaroo.org/mks/practice.html" class="resource-link">Math Kangaroo - Practice Problems</a>
      </div>
      
      <h2>Strategy 3: Connect Math to Real-World Interests</h2>
      <div class="strategy-box">
        <p><strong>What to do:</strong> Find mathematical applications in {{studentName}}''s hobbies and interests.</p>
        
        <p><strong>Why it works:</strong> High achievers stay engaged when they see mathematics as a tool for understanding the world, not just a school subject.</p>
        
        <p><strong>Examples by interest:</strong></p>
        <ul>
          <li><strong>Sports:</strong> Calculate batting averages, analyze game statistics, predict tournament outcomes using probability</li>
          <li><strong>Gaming:</strong> Optimize resource allocation, calculate damage per second, analyze game economies</li>
          <li><strong>Music:</strong> Explore mathematical patterns in rhythm, frequency ratios in harmonies, fractal patterns in compositions</li>
          <li><strong>Art:</strong> Study golden ratio, tessellations, perspective drawing using geometry</li>
          <li><strong>Cooking:</strong> Scale recipes, calculate ratios, optimize ingredient costs</li>
        </ul>
        
        <p><strong>This week''s activity:</strong> Ask {{studentName}} to identify one mathematical concept in something they enjoy, then explore it together.</p>
      </div>
      
      <h2>{{#if weakTopics}}Bonus: Polishing {{weakTopics}}{{/if}}</h2>
      {{#if weakTopics}}
      <p>While {{studentName}} excels overall, spending 15 minutes daily on <strong>{{weakTopics}}</strong> will turn these minor gaps into strengths. Here are targeted resources:</p>
      <a href="https://www.khanacademy.org" class="resource-link">Khan Academy - Free Practice</a><br>
      <a href="https://www.mathsisfun.com" class="resource-link">Math Is Fun - Concept Explanations</a>
      {{/if}}
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 30px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">🏆 Want Expert Guidance?</h3>
        <p>These strategies are powerful, but imagine {{studentName}} working with a dedicated mathematics teacher who:</p>
        <ul>
          <li>Designs personalized challenge problems based on {{studentName}}''s interests</li>
          <li>Provides olympiad-level training and competition preparation</li>
          <li>Mentors {{studentName}} through advanced concepts at their own pace</li>
          <li>Monitors progress and adjusts curriculum weekly</li>
        </ul>
        <p>That''s exactly what our <strong>Elite Program</strong> provides.</p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Explore Elite Program →</a>
      </div>
      
      <p><strong>Tomorrow:</strong> I''ll send you specific resources for competition mathematics and advanced problem-solving.</p>
      
      <p>Try at least one strategy this week and see how {{studentName}} responds!</p>
      
      <p>Warm regards,<br>
      <strong>The SCHROOL Team</strong><br>
      📞 1800 SCHROOL<br>
      🌐 <a href="https://schrool.com">www.schrool.com</a></p>
    </div>
    
    <div class="footer">
      <p>You''re receiving this email as part of our diagnostic test follow-up series.</p>
      <p><a href="{{unsubscribeLink}}">Unsubscribe</a> | <a href="https://schrool.com/privacy">Privacy Policy</a></p>
    </div>
  </div>
</body>
</html>',
  'Hi {{parentName}},

Yesterday, I shared {{studentName}}''s excellent assessment results. Today, I want to give you three specific strategies you can implement this week to keep {{studentName}} challenged and engaged.

STRATEGY 1: The "Explain It Back" Method

What to do: After {{studentName}} solves a challenging problem, ask them to explain their solution process to you as if you don''t understand mathematics.

Why it works: High-achieving students often solve problems intuitively without fully articulating their reasoning. Explaining forces them to organize their thinking and identify gaps in their own understanding.

How to implement:
1. Give {{studentName}} a problem slightly above their current level
2. After they solve it, say: "That''s great! Now explain it to me like I''m in Year 3"
3. Ask follow-up questions: "Why did you choose that method?" "Could you solve it differently?"
4. Praise clear explanations, not just correct answers

Example problem for this week: "If you multiply two numbers and get 72, and one number is 3 more than the other, what are the two numbers?" (Answer: 8 and 9)

STRATEGY 2: Weekly "Challenge Problem" Ritual

What to do: Dedicate 30 minutes every Saturday morning to a single challenging problem that requires creative thinking.

Why it works: High achievers need problems that can''t be solved with memorized procedures. These build perseverance and creative problem-solving.

How to implement:
1. Choose a problem from mathematics olympiad resources
2. Give {{studentName}} 30 minutes with no interruptions
3. If stuck, provide hints, not answers
4. Discuss multiple solution approaches afterward
5. Celebrate effort and creative thinking, not just correct answers

Free resources:
- Australian Mathematics Trust: https://www.amt.edu.au/mathematics-competitions
- Math Kangaroo Practice: https://www.mathkangaroo.org/mks/practice.html

STRATEGY 3: Connect Math to Real-World Interests

What to do: Find mathematical applications in {{studentName}}''s hobbies and interests.

Why it works: High achievers stay engaged when they see mathematics as a tool for understanding the world, not just a school subject.

Examples by interest:
- Sports: Calculate batting averages, analyze game statistics, predict tournament outcomes
- Gaming: Optimize resource allocation, calculate damage per second, analyze game economies
- Music: Explore mathematical patterns in rhythm, frequency ratios in harmonies
- Art: Study golden ratio, tessellations, perspective drawing using geometry
- Cooking: Scale recipes, calculate ratios, optimize ingredient costs

This week''s activity: Ask {{studentName}} to identify one mathematical concept in something they enjoy, then explore it together.

{{#if weakTopics}}
BONUS: Polishing {{weakTopics}}
While {{studentName}} excels overall, spending 15 minutes daily on {{weakTopics}} will turn these minor gaps into strengths.

Targeted resources:
- Khan Academy: https://www.khanacademy.org
- Math Is Fun: https://www.mathsisfun.com
{{/if}}

Want Expert Guidance?
These strategies are powerful, but imagine {{studentName}} working with a dedicated mathematics teacher who:
- Designs personalized challenge problems based on {{studentName}}''s interests
- Provides olympiad-level training and competition preparation
- Mentors {{studentName}} through advanced concepts at their own pace
- Monitors progress and adjusts curriculum weekly

That''s exactly what our Elite Program provides.
Explore: https://schrool.com/enroll/elite

Tomorrow: I''ll send you specific resources for competition mathematics and advanced problem-solving.

Try at least one strategy this week and see how {{studentName}} responds!

Warm regards,
The SCHROOL Team
1800 SCHROOL
www.schrool.com

---
You''re receiving this email as part of our diagnostic test follow-up series.
Unsubscribe: {{unsubscribeLink}} | Privacy: https://schrool.com/privacy',
  1
);

-- ============================================================================
-- TIER 2: 70-84% (Good Performance) - Email 1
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
  1,
  1,
  'Start Here: 3 Steps to Boost {{studentName}}''s Math Skills 📈',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .strategy-box { background: #dbeafe; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6; margin: 20px 0; }
    .cta-button { background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .checklist { background: #f0fdf4; padding: 15px; border-radius: 6px; margin: 15px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✅ Your Action Plan for {{studentName}}</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Yesterday, I shared {{studentName}}''s assessment results. Today, I''m giving you <strong>three practical steps</strong> you can start immediately to help {{studentName}} strengthen their mathematical foundation.</p>
      
      <p>These strategies are proven to work for students at {{studentName}}''s level. Pick one to start with, or try all three!</p>
      
      <h2>Step 1: The "15-Minute Daily Practice" Rule</h2>
      <div class="strategy-box">
        <p><strong>What to do:</strong> Have {{studentName}} practice mathematics for just 15 minutes every day, focusing on ONE specific topic each week.</p>
        
        <p><strong>Why it works:</strong> Consistency beats intensity. Daily practice builds neural pathways and prevents knowledge decay. Focusing on one topic per week ensures mastery before moving on.</p>
        
        <p><strong>How to implement:</strong></p>
        <div class="checklist">
          <strong>This Week''s Focus: {{#if weakTopics}}{{weakTopics}}{{else}}Review fundamentals{{/if}}</strong>
          <ol>
            <li><strong>Monday-Wednesday:</strong> Watch 1 short video lesson (5-7 minutes)</li>
            <li><strong>Thursday-Friday:</strong> Complete 10 practice problems</li>
            <li><strong>Saturday:</strong> Take a 5-question quiz</li>
            <li><strong>Sunday:</strong> Review mistakes and redo incorrect problems</li>
          </ol>
        </div>
        
        <p><strong>Free resources for this week:</strong></p>
        <ul>
          <li><a href="https://www.khanacademy.org">Khan Academy</a> - Free video lessons and practice</li>
          <li><a href="https://www.mathsisfun.com">Math Is Fun</a> - Clear explanations with examples</li>
        </ul>
        
        <p><strong>Pro tip:</strong> Set a timer for exactly 15 minutes. When it rings, stop—even if {{studentName}} wants to continue. This keeps practice feeling manageable and prevents burnout.</p>
      </div>
      
      <h2>Step 2: The "Mistake Journal" Technique</h2>
      <div class="strategy-box">
        <p><strong>What to do:</strong> Create a notebook where {{studentName}} records every mistake, the correct solution, and what they learned.</p>
        
        <p><strong>Why it works:</strong> Students at this level often make the same mistakes repeatedly. A mistake journal helps identify patterns and prevents repeated errors.</p>
        
        <p><strong>How to implement:</strong></p>
        <ol>
          <li>Buy a dedicated notebook (make it special—let {{studentName}} choose one they like)</li>
          <li>When {{studentName}} gets a problem wrong, have them write:
            <ul>
              <li>The problem</li>
              <li>What they did wrong</li>
              <li>The correct solution</li>
              <li>A reminder note (e.g., "Remember to check if the answer makes sense")</li>
            </ul>
          </li>
          <li>Review the journal once a week</li>
          <li>Celebrate when {{studentName}} avoids a mistake they previously made</li>
        </ol>
        
        <p><strong>Example entry:</strong></p>
        <pre style="background: #f9fafb; padding: 10px; border-radius: 4px;">
Problem: 3/4 + 2/3 = ?
My answer: 5/7 ❌
Correct answer: 17/12 or 1 5/12 ✅
What I learned: Can''t add fractions with different denominators directly!
Must find common denominator first (12).
Reminder: Always check if denominators match!
        </pre>
      </div>
      
      <h2>Step 3: The "Teach Someone Else" Method</h2>
      <div class="strategy-box">
        <p><strong>What to do:</strong> Have {{studentName}} teach a concept they just learned to someone else (you, a sibling, even a stuffed animal!).</p>
        
        <p><strong>Why it works:</strong> Teaching forces students to organize their knowledge and identify gaps in understanding. If they can''t explain it, they don''t fully understand it yet.</p>
        
        <p><strong>How to implement:</strong></p>
        <ol>
          <li>After {{studentName}} learns a new concept, say: "I don''t understand [topic]. Can you teach me?"</li>
          <li>Ask questions like:
            <ul>
              <li>"Why does that work?"</li>
              <li>"Can you show me another example?"</li>
              <li>"What if we changed this number?"</li>
            </ul>
          </li>
          <li>Praise clear explanations</li>
          <li>If {{studentName}} struggles to explain, that''s valuable feedback—it shows where they need more practice</li>
        </ol>
        
        <p><strong>This week''s challenge:</strong> Have {{studentName}} teach you one concept they learned this week. Make it fun—maybe they can use a whiteboard or draw pictures!</p>
      </div>
      
      <h2>{{#if weakTopics}}Priority Focus: {{weakTopics}}{{/if}}</h2>
      {{#if weakTopics}}
      <p>Based on {{studentName}}''s assessment, these topics need attention first: <strong>{{weakTopics}}</strong>.</p>
      <p>Start your 15-minute daily practice with these topics this week. I''ll send specific resources for each topic in my next email.</p>
      {{/if}}
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 30px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">📚 Structured Learning with SCHROOL</h3>
        <p>These strategies will help, but imagine if {{studentName}} had:</p>
        <ul>
          <li>A structured curriculum that addresses their specific gaps</li>
          <li>Video lessons designed for their learning level</li>
          <li>Automatic progress tracking</li>
          <li>Phone tutor support when they get stuck</li>
        </ul>
        <p>That''s our <strong>Standard Program</strong> - perfect for students who need structured guidance:</p>
        <p><strong>$997 upfront (SAVE $191) or $1,188 payment plan</strong></p>
        <a href="https://schrool.com/enroll/standard" class="cta-button">Explore Standard Program →</a>
        
        <p style="margin-top: 20px;">Or, for faster results with personalized 1-on-1 attention, consider our <strong>Elite Program</strong> with a dedicated teacher.</p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Explore Elite Program →</a>
      </div>
      
      <p><strong>Tomorrow:</strong> I''ll send you free practice resources specifically for {{studentName}}''s weak areas.</p>
      
      <p>Start with just ONE of these strategies this week. Small, consistent steps lead to big improvements!</p>
      
      <p>Warm regards,<br>
      <strong>The SCHROOL Team</strong><br>
      📞 1800 SCHROOL<br>
      🌐 <a href="https://schrool.com">www.schrool.com</a></p>
    </div>
    
    <div class="footer">
      <p>You''re receiving this email as part of our diagnostic test follow-up series.</p>
      <p><a href="{{unsubscribeLink}}">Unsubscribe</a> | <a href="https://schrool.com/privacy">Privacy Policy</a></p>
    </div>
  </div>
</body>
</html>',
  'Hi {{parentName}},

Yesterday, I shared {{studentName}}''s assessment results. Today, I''m giving you three practical steps you can start immediately to help {{studentName}} strengthen their mathematical foundation.

These strategies are proven to work for students at {{studentName}}''s level. Pick one to start with, or try all three!

STEP 1: The "15-Minute Daily Practice" Rule

What to do: Have {{studentName}} practice mathematics for just 15 minutes every day, focusing on ONE specific topic each week.

Why it works: Consistency beats intensity. Daily practice builds neural pathways and prevents knowledge decay.

How to implement:
This Week''s Focus: {{#if weakTopics}}{{weakTopics}}{{else}}Review fundamentals{{/if}}

Monday-Wednesday: Watch 1 short video lesson (5-7 minutes)
Thursday-Friday: Complete 10 practice problems
Saturday: Take a 5-question quiz
Sunday: Review mistakes and redo incorrect problems

Free resources:
- Khan Academy: https://www.khanacademy.org
- Math Is Fun: https://www.mathsisfun.com

Pro tip: Set a timer for exactly 15 minutes. When it rings, stop—even if {{studentName}} wants to continue.

STEP 2: The "Mistake Journal" Technique

What to do: Create a notebook where {{studentName}} records every mistake, the correct solution, and what they learned.

Why it works: Students at this level often make the same mistakes repeatedly. A mistake journal helps identify patterns.

How to implement:
1. Buy a dedicated notebook
2. When {{studentName}} gets a problem wrong, write:
   - The problem
   - What they did wrong
   - The correct solution
   - A reminder note
3. Review the journal once a week
4. Celebrate when {{studentName}} avoids a previous mistake

STEP 3: The "Teach Someone Else" Method

What to do: Have {{studentName}} teach a concept they just learned to someone else.

Why it works: Teaching forces students to organize their knowledge and identify gaps.

How to implement:
1. After {{studentName}} learns a new concept, say: "I don''t understand [topic]. Can you teach me?"
2. Ask questions like "Why does that work?" and "Can you show me another example?"
3. Praise clear explanations
4. If they struggle to explain, that shows where they need more practice

This week''s challenge: Have {{studentName}} teach you one concept they learned this week.

{{#if weakTopics}}
PRIORITY FOCUS: {{weakTopics}}
Based on {{studentName}}''s assessment, these topics need attention first. Start your 15-minute daily practice with these topics this week.
{{/if}}

Structured Learning with SCHROOL:
These strategies will help, but imagine if {{studentName}} had:
- A structured curriculum that addresses their specific gaps
- Video lessons designed for their learning level
- Automatic progress tracking
- Phone tutor support when they get stuck

That''s our Standard Program: $997 upfront (SAVE $191) or $1,188 payment plan
Enroll: https://schrool.com/enroll/standard

Or, for faster results with personalized 1-on-1 attention, consider our Elite Program.
Explore: https://schrool.com/enroll/elite

Tomorrow: I''ll send you free practice resources specifically for {{studentName}}''s weak areas.

Start with just ONE of these strategies this week. Small, consistent steps lead to big improvements!

Warm regards,
The SCHROOL Team
1800 SCHROOL
www.schrool.com

---
You''re receiving this email as part of our diagnostic test follow-up series.
Unsubscribe: {{unsubscribeLink}} | Privacy: https://schrool.com/privacy',
  1
);

-- (Tier 3 and Tier 4 Email 1 continue in next section due to length...)
-- ============================================================================
-- EMAIL 1 - DAY 1 - TIER 3 & 4
-- Continuation from email-1-day1.sql
-- ============================================================================

-- ============================================================================
-- TIER 3: 55-69% (Needs Improvement) - Email 1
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
  1,
  1,
  '⚡ Start Today: 3 Immediate Actions for {{studentName}}',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .urgent-box { background: #fffbeb; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b; margin: 20px 0; }
    .cta-button { background: #f59e0b; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .action-item { background: #fef3c7; padding: 15px; border-radius: 6px; margin: 15px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎯 Your Emergency Action Plan</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Yesterday, I shared {{studentName}}''s assessment results showing gaps in foundational concepts. Today, I''m giving you <strong>three immediate actions</strong> to start closing those gaps TODAY.</p>
      
      <p><strong>Time is critical.</strong> Every day without intervention makes catch-up harder. But the good news? These three actions take less than 30 minutes total and will start showing results within a week.</p>
      
      <h2>Action 1: Identify the "Anchor Gaps" (10 minutes)</h2>
      <div class="urgent-box">
        <p><strong>What to do:</strong> Sit with {{studentName}} and identify the 2-3 most basic concepts they''re struggling with.</p>
        
        <p><strong>Why this matters:</strong> Mathematical concepts build on each other like a tower. If the foundation is shaky, everything above it will be unstable. We need to find the "anchor gaps" - the fundamental concepts causing problems.</p>
        
        <p><strong>How to do it (10 minutes):</strong></p>
        <div class="action-item">
          <strong>Tonight, ask {{studentName}} these questions:</strong>
          <ol>
            <li>"Which math topic makes you feel most confused?"</li>
            <li>"When you see a math problem, what part makes you want to skip it?"</li>
            <li>"If you could go back and relearn one thing, what would it be?"</li>
          </ol>
          <p>Write down their answers. These are your anchor gaps.</p>
        </div>
        
        {{#if weakTopics}}
        <p><strong>Based on the assessment, focus on: {{weakTopics}}</strong></p>
        {{/if}}
      </div>
      
      <h2>Action 2: The "Back to Basics" Reset (15 minutes daily)</h2>
      <div class="urgent-box">
        <p><strong>What to do:</strong> Starting tomorrow, spend 15 minutes daily on ONE basic concept, starting from the absolute fundamentals.</p>
        
        <p><strong>Why this works:</strong> Students at this level often have gaps in basic concepts they''re "supposed" to know. Going back to basics (without shame) rebuilds the foundation properly.</p>
        
        <p><strong>This Week''s Plan:</strong></p>
        <div class="action-item">
          <strong>Monday-Tuesday: Basic Operations Review</strong>
          <ul>
            <li>Watch: <a href="https://www.khanacademy.org/math/arithmetic">Khan Academy - Arithmetic Basics</a></li>
            <li>Practice: 10 simple problems (addition, subtraction, multiplication, division)</li>
            <li>Goal: 100% accuracy before moving on</li>
          </ul>
          
          <strong>Wednesday-Thursday: Fractions Foundation</strong>
          <ul>
            <li>Watch: <a href="https://www.mathsisfun.com/fractions.html">Math Is Fun - Fractions</a></li>
            <li>Practice: Converting fractions, finding common denominators</li>
            <li>Use visual aids (pizza slices, pie charts)</li>
          </ul>
          
          <strong>Friday-Saturday: Word Problems Basics</strong>
          <ul>
            <li>Practice identifying what the problem is asking</li>
            <li>Circle numbers and underline key words</li>
            <li>Start with very simple problems</li>
          </ul>
          
          <strong>Sunday: Review and Celebrate</strong>
          <ul>
            <li>Redo any problems {{studentName}} got wrong during the week</li>
            <li>Celebrate progress, no matter how small</li>
          </ul>
        </div>
        
        <p><strong>Critical rule:</strong> Don''t move to the next topic until {{studentName}} can do the current one confidently. Speed doesn''t matter - mastery does.</p>
      </div>
      
      <h2>Action 3: Create a "Safe Practice" Environment (5 minutes setup)</h2>
      <div class="urgent-box">
        <p><strong>What to do:</strong> Set up a judgment-free zone where {{studentName}} can practice without fear of being wrong.</p>
        
        <p><strong>Why this matters:</strong> Students with gaps often develop math anxiety. They avoid practice because being wrong feels shameful. We need to remove that fear.</p>
        
        <p><strong>How to set it up:</strong></p>
        <div class="action-item">
          <ol>
            <li><strong>Create a "Practice Zone":</strong> Designate a specific place (desk, table corner) for math practice</li>
            <li><strong>Set the rule:</strong> "In the Practice Zone, mistakes are learning opportunities, not failures"</li>
            <li><strong>Use encouraging language:</strong>
              <ul>
                <li>❌ Don''t say: "That''s wrong" or "You should know this"</li>
                <li>✅ Do say: "Let''s figure out where the confusion is" or "That''s a common mistake - let''s fix it together"</li>
              </ul>
            </li>
            <li><strong>Celebrate effort, not just correct answers:</strong> "I''m proud you tried that problem even though it was hard"</li>
            <li><strong>Make it low-pressure:</strong> No tests, no grades, just practice</li>
          </ol>
        </div>
      </div>
      
      <h2>Free Resources for This Week:</h2>
      <ul>
        <li><a href="https://www.khanacademy.org">Khan Academy</a> - Start with "Arithmetic" section</li>
        <li><a href="https://www.mathsisfun.com">Math Is Fun</a> - Clear explanations with visuals</li>
        <li><a href="https://www.mathplayground.com">Math Playground</a> - Games that build basic skills</li>
      </ul>
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 30px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">📚 Need Structured Support?</h3>
        <p>These actions will help, but {{studentName}} needs consistent, structured support to close these gaps completely.</p>
        
        <p><strong>SCHROOL Standard Program</strong> provides:</p>
        <ul>
          <li>Structured curriculum starting from basics</li>
          <li>Video lessons at {{studentName}}''s pace</li>
          <li>Practice exercises with instant feedback</li>
          <li>3 months phone tutor support (30 mins/week)</li>
        </ul>
        <p><strong>$997 upfront (SAVE $191) or $1,188 payment plan</strong></p>
        <a href="https://schrool.com/enroll/standard" class="cta-button">Get Structured Support →</a>
        
        <p style="margin-top: 20px;"><strong>For faster results:</strong> Our Elite Program provides 1-on-1 personalized instruction with a dedicated teacher who can address {{studentName}}''s specific gaps.</p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Explore Elite Program →</a>
      </div>
      
      <p><strong>Tomorrow:</strong> I''ll send you specific practice resources for {{#if weakTopics}}{{weakTopics}}{{else}}the foundational topics {{studentName}} needs most{{/if}}.</p>
      
      <p><strong>Do these three actions today.</strong> Don''t wait until "next week" or "when we have more time." Start tonight with Action 1 (10 minutes), then begin Action 2 tomorrow morning.</p>
      
      <p>Every day counts. Let''s get {{studentName}} back on track.</p>
      
      <p>Warm regards,<br>
      <strong>The SCHROOL Team</strong><br>
      📞 1800 SCHROOL<br>
      🌐 <a href="https://schrool.com">www.schrool.com</a></p>
    </div>
    
    <div class="footer">
      <p>You''re receiving this email as part of our diagnostic test follow-up series.</p>
      <p><a href="{{unsubscribeLink}}">Unsubscribe</a> | <a href="https://schrool.com/privacy">Privacy Policy</a></p>
    </div>
  </div>
</body>
</html>',
  'Hi {{parentName}},

Yesterday, I shared {{studentName}}''s assessment results showing gaps in foundational concepts. Today, I''m giving you three immediate actions to start closing those gaps TODAY.

Time is critical. Every day without intervention makes catch-up harder. But the good news? These three actions take less than 30 minutes total and will start showing results within a week.

ACTION 1: Identify the "Anchor Gaps" (10 minutes)

What to do: Sit with {{studentName}} and identify the 2-3 most basic concepts they''re struggling with.

Why this matters: Mathematical concepts build on each other like a tower. If the foundation is shaky, everything above it will be unstable.

How to do it (10 minutes):
Tonight, ask {{studentName}} these questions:
1. "Which math topic makes you feel most confused?"
2. "When you see a math problem, what part makes you want to skip it?"
3. "If you could go back and relearn one thing, what would it be?"

Write down their answers. These are your anchor gaps.

{{#if weakTopics}}Based on the assessment, focus on: {{weakTopics}}{{/if}}

ACTION 2: The "Back to Basics" Reset (15 minutes daily)

What to do: Starting tomorrow, spend 15 minutes daily on ONE basic concept, starting from the absolute fundamentals.

This Week''s Plan:

Monday-Tuesday: Basic Operations Review
- Watch: Khan Academy - Arithmetic Basics
- Practice: 10 simple problems
- Goal: 100% accuracy before moving on

Wednesday-Thursday: Fractions Foundation
- Watch: Math Is Fun - Fractions
- Practice: Converting fractions, finding common denominators
- Use visual aids (pizza slices, pie charts)

Friday-Saturday: Word Problems Basics
- Practice identifying what the problem is asking
- Circle numbers and underline key words
- Start with very simple problems

Sunday: Review and Celebrate
- Redo any problems {{studentName}} got wrong during the week
- Celebrate progress, no matter how small

Critical rule: Don''t move to the next topic until {{studentName}} can do the current one confidently.

ACTION 3: Create a "Safe Practice" Environment (5 minutes setup)

What to do: Set up a judgment-free zone where {{studentName}} can practice without fear of being wrong.

How to set it up:
1. Create a "Practice Zone": Designate a specific place for math practice
2. Set the rule: "In the Practice Zone, mistakes are learning opportunities"
3. Use encouraging language:
   - DON''T say: "That''s wrong" or "You should know this"
   - DO say: "Let''s figure out where the confusion is"
4. Celebrate effort, not just correct answers
5. Make it low-pressure: No tests, no grades, just practice

Free Resources:
- Khan Academy: https://www.khanacademy.org (start with "Arithmetic")
- Math Is Fun: https://www.mathsisfun.com
- Math Playground: https://www.mathplayground.com

Need Structured Support?
These actions will help, but {{studentName}} needs consistent, structured support to close these gaps completely.

SCHROOL Standard Program provides:
- Structured curriculum starting from basics
- Video lessons at {{studentName}}''s pace
- Practice exercises with instant feedback
- 3 months phone tutor support (30 mins/week)
$997 upfront (SAVE $191) or $1,188 payment plan
Enroll: https://schrool.com/enroll/standard

For faster results: Our Elite Program provides 1-on-1 personalized instruction.
Explore: https://schrool.com/enroll/elite

Tomorrow: I''ll send you specific practice resources for {{#if weakTopics}}{{weakTopics}}{{else}}the foundational topics {{studentName}} needs most{{/if}}.

Do these three actions today. Don''t wait until "next week." Start tonight with Action 1 (10 minutes), then begin Action 2 tomorrow morning.

Every day counts. Let''s get {{studentName}} back on track.

Warm regards,
The SCHROOL Team
1800 SCHROOL
www.schrool.com

---
You''re receiving this email as part of our diagnostic test follow-up series.
Unsubscribe: {{unsubscribeLink}} | Privacy: https://schrool.com/privacy',
  1
);

-- ============================================================================
-- TIER 4: <55% (Critical) - Email 1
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
  1,
  1,
  '🚨 URGENT: Start These 3 Actions for {{studentName}} Tonight',
  '<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
    .critical-box { background: #fef2f2; padding: 20px; border-radius: 8px; border: 3px solid #dc2626; margin: 20px 0; }
    .cta-button { background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 10px 10px; }
    .emergency-action { background: #fee2e2; padding: 15px; border-radius: 6px; margin: 15px 0; border-left: 4px solid #dc2626; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>⚠️ Emergency Action Plan for {{studentName}}</h1>
    </div>
    
    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Yesterday, I shared {{studentName}}''s assessment results indicating critical gaps. Today, I''m giving you <strong>three emergency actions</strong> to start TONIGHT.</p>
      
      <div class="critical-box">
        <h3 style="color: #dc2626; margin-top: 0;">⏰ Why This Is Urgent</h3>
        <p><strong>{{studentName}} is falling further behind every day.</strong> Without immediate intervention:</p>
        <ul>
          <li>The gap between {{studentName}} and their peers will widen</li>
          <li>Math anxiety and avoidance will increase</li>
          <li>Catch-up will become exponentially harder</li>
          <li>Future academic success will be at risk</li>
        </ul>
        <p style="color: #dc2626; font-weight: bold;">But if we act NOW, we can turn this around. Here''s how:</p>
      </div>
      
      <h2>Emergency Action 1: The "Foundation Assessment" (Tonight, 15 minutes)</h2>
      <div class="emergency-action">
        <p><strong>What to do:</strong> Sit with {{studentName}} tonight and assess their understanding of the most basic concepts.</p>
        
        <p><strong>How to do it:</strong></p>
        <ol>
          <li><strong>Test basic arithmetic (5 minutes):</strong>
            <ul>
              <li>Ask: "What is 7 + 8?" "What is 12 - 5?" "What is 6 × 4?"</li>
              <li>If {{studentName}} struggles or uses fingers for single-digit problems, this is where we start</li>
            </ul>
          </li>
          <li><strong>Test fraction understanding (5 minutes):</strong>
            <ul>
              <li>Draw a circle, divide it into 4 parts, shade 1 part</li>
              <li>Ask: "What fraction is shaded?"</li>
              <li>If {{studentName}} can''t answer, fractions need complete rebuilding</li>
            </ul>
          </li>
          <li><strong>Test word problem comprehension (5 minutes):</strong>
            <ul>
              <li>Say: "If you have 3 apples and I give you 2 more, how many do you have?"</li>
              <li>If {{studentName}} can''t translate this to 3 + 2, word problems need work</li>
            </ul>
          </li>
        </ol>
        
        <p><strong>Write down what {{studentName}} struggles with. This is your starting point.</strong></p>
      </div>
      
      <h2>Emergency Action 2: Daily "Micro-Lessons" (Starting Tomorrow, 20 minutes)</h2>
      <div class="emergency-action">
        <p><strong>What to do:</strong> Starting tomorrow, dedicate 20 minutes EVERY day to one micro-lesson on a single basic concept.</p>
        
        <p><strong>Critical rules:</strong></p>
        <ul>
          <li>✅ Start with the SIMPLEST concepts (even if they seem "too easy")</li>
          <li>✅ Use physical objects (coins, blocks, drawings) - not just abstract numbers</li>
          <li>✅ Don''t move forward until {{studentName}} masters the current concept</li>
          <li>✅ Make it judgment-free - praise effort, not ability</li>
        </ul>
        
        <p><strong>This Week''s Emergency Curriculum:</strong></p>
        
        <div style="background: #fff; padding: 15px; border: 1px solid #fecaca; border-radius: 6px; margin: 10px 0;">
          <strong>Day 1-2: Single-Digit Addition</strong>
          <ul>
            <li>Use physical objects (coins, blocks)</li>
            <li>Practice: 2+3, 4+5, 6+2, etc.</li>
            <li>Goal: Instant recall without counting</li>
            <li>Resource: <a href="https://www.mathsisfun.com/numbers/addition.html">Math Is Fun - Addition</a></li>
          </ul>
        </div>
        
        <div style="background: #fff; padding: 15px; border: 1px solid #fecaca; border-radius: 6px; margin: 10px 0;">
          <strong>Day 3-4: Single-Digit Subtraction</strong>
          <ul>
            <li>Use physical objects to "take away"</li>
            <li>Practice: 8-3, 9-4, 7-2, etc.</li>
            <li>Goal: Instant recall</li>
            <li>Resource: <a href="https://www.mathsisfun.com/numbers/subtraction.html">Math Is Fun - Subtraction</a></li>
          </ul>
        </div>
        
        <div style="background: #fff; padding: 15px; border: 1px solid #fecaca; border-radius: 6px; margin: 10px 0;">
          <strong>Day 5-6: Multiplication Tables (2x, 5x, 10x only)</strong>
          <ul>
            <li>Use skip counting: 2, 4, 6, 8...</li>
            <li>Use visual patterns</li>
            <li>Practice only these three tables this week</li>
            <li>Resource: <a href="https://www.mathsisfun.com/tables.html">Math Is Fun - Times Tables</a></li>
          </ul>
        </div>
        
        <div style="background: #fff; padding: 15px; border: 1px solid #fecaca; border-radius: 6px; margin: 10px 0;">
          <strong>Day 7: Review Everything</strong>
          <ul>
            <li>Mix problems from Days 1-6</li>
            <li>Celebrate progress</li>
            <li>Identify what still needs work</li>
          </ul>
        </div>
        
        <p><strong>DO NOT skip ahead.</strong> Mastery of basics is more important than covering more topics.</p>
      </div>
      
      <h2>Emergency Action 3: Eliminate Math Anxiety (Starting Now)</h2>
      <div class="emergency-action">
        <p><strong>What to do:</strong> Create a completely safe, pressure-free environment for math practice.</p>
        
        <p><strong>{{studentName}} likely has significant math anxiety.</strong> Every time they see a math problem, they feel stress and fear. We need to break this association.</p>
        
        <p><strong>How to do it:</strong></p>
        <ol>
          <li><strong>Never express frustration:</strong> Even if {{studentName}} gets the same problem wrong 10 times, stay patient and encouraging</li>
          <li><strong>Use these phrases:</strong>
            <ul>
              <li>"Let''s figure this out together"</li>
              <li>"Making mistakes is how we learn"</li>
              <li>"I''m proud of you for trying"</li>
              <li>"This is hard, but you''re working on it"</li>
            </ul>
          </li>
          <li><strong>Avoid these phrases:</strong>
            <ul>
              <li>"This is easy" (it''s not easy for them)</li>
              <li>"You should know this" (shame doesn''t help)</li>
              <li>"Try harder" (they are trying)</li>
              <li>"What''s wrong with you?" (destroys confidence)</li>
            </ul>
          </li>
          <li><strong>Make it playful:</strong> Use games, competitions with themselves (not others), rewards for effort</li>
          <li><strong>Keep sessions short:</strong> 20 minutes maximum. Stop before frustration builds.</li>
        </ol>
      </div>
      
      <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 30px 0;">
        <h3 style="color: #2563eb; margin-top: 0;">🆘 {{studentName}} Needs Professional Help</h3>
        <p><strong>These actions will help, but let''s be honest: {{studentName}} needs intensive, professional intervention.</strong></p>
        
        <p>At this level, self-paced programs aren''t enough. {{studentName}} needs:</p>
        <ul>
          <li>A dedicated teacher who understands learning difficulties</li>
          <li>1-on-1 personalized instruction tailored to their exact level</li>
          <li>Patient, encouraging guidance that rebuilds confidence</li>
          <li>Systematic curriculum starting from absolute basics</li>
          <li>Weekly progress monitoring and curriculum adjustment</li>
        </ul>
        
        <p><strong>SCHROOL Elite Program</strong> provides exactly this:</p>
        <ul>
          <li>Dedicated mathematics teacher assigned to {{studentName}}</li>
          <li>Twice-weekly live Zoom sessions (1 hour each)</li>
          <li>Customized curriculum starting from {{studentName}}''s current level</li>
          <li>24+ weeks of intensive support</li>
          <li>Direct parent-teacher communication</li>
        </ul>
        
        <p><strong>Investment: $5,584 upfront (SAVE $410) or $5,994 payment plan</strong></p>
        <a href="https://schrool.com/enroll/elite" class="cta-button">Get Immediate Professional Help →</a>
        
        <p style="margin-top: 20px;"><strong>Or call us now: 1800 SCHROOL</strong></p>
        <p>Speak with our team about {{studentName}}''s situation. We can start as early as next week.</p>
      </div>
      
      <p><strong>Tomorrow:</strong> I''ll send you specific resources and a detailed week-by-week plan for the next month.</p>
      
      <p><strong>But don''t wait for tomorrow''s email. Do Emergency Action 1 TONIGHT.</strong> The 15-minute foundation assessment will tell you exactly where to start.</p>
      
      <p>{{studentName}}''s mathematical future depends on the actions you take in the next few days. Let''s turn this around together.</p>
      
      <p>With urgent concern and commitment to help,<br>
      <strong>The SCHROOL Team</strong><br>
      📞 1800 SCHROOL (call us now)<br>
      🌐 <a href="https://schrool.com">www.schrool.com</a></p>
    </div>
    
    <div class="footer">
      <p>You''re receiving this email as part of our diagnostic test follow-up series.</p>
      <p><a href="{{unsubscribeLink}}">Unsubscribe</a> | <a href="https://schrool.com/privacy">Privacy Policy</a></p>
    </div>
  </div>
</body>
</html>',
  'Hi {{parentName}},

Yesterday, I shared {{studentName}}''s assessment results indicating critical gaps. Today, I''m giving you three emergency actions to start TONIGHT.

WHY THIS IS URGENT:
{{studentName}} is falling further behind every day. Without immediate intervention:
- The gap between {{studentName}} and their peers will widen
- Math anxiety and avoidance will increase
- Catch-up will become exponentially harder
- Future academic success will be at risk

But if we act NOW, we can turn this around. Here''s how:

EMERGENCY ACTION 1: The "Foundation Assessment" (Tonight, 15 minutes)

What to do: Sit with {{studentName}} tonight and assess their understanding of the most basic concepts.

How to do it:
1. Test basic arithmetic (5 minutes):
   - Ask: "What is 7 + 8?" "What is 12 - 5?" "What is 6 × 4?"
   - If {{studentName}} struggles or uses fingers for single-digit problems, this is where we start

2. Test fraction understanding (5 minutes):
   - Draw a circle, divide it into 4 parts, shade 1 part
   - Ask: "What fraction is shaded?"
   - If {{studentName}} can''t answer, fractions need complete rebuilding

3. Test word problem comprehension (5 minutes):
   - Say: "If you have 3 apples and I give you 2 more, how many do you have?"
   - If {{studentName}} can''t translate this to 3 + 2, word problems need work

Write down what {{studentName}} struggles with. This is your starting point.

EMERGENCY ACTION 2: Daily "Micro-Lessons" (Starting Tomorrow, 20 minutes)

What to do: Starting tomorrow, dedicate 20 minutes EVERY day to one micro-lesson on a single basic concept.

Critical rules:
- Start with the SIMPLEST concepts (even if they seem "too easy")
- Use physical objects (coins, blocks, drawings) - not just abstract numbers
- Don''t move forward until {{studentName}} masters the current concept
- Make it judgment-free - praise effort, not ability

This Week''s Emergency Curriculum:

Day 1-2: Single-Digit Addition
- Use physical objects (coins, blocks)
- Practice: 2+3, 4+5, 6+2, etc.
- Goal: Instant recall without counting
- Resource: https://www.mathsisfun.com/numbers/addition.html

Day 3-4: Single-Digit Subtraction
- Use physical objects to "take away"
- Practice: 8-3, 9-4, 7-2, etc.
- Goal: Instant recall
- Resource: https://www.mathsisfun.com/numbers/subtraction.html

Day 5-6: Multiplication Tables (2x, 5x, 10x only)
- Use skip counting: 2, 4, 6, 8...
- Use visual patterns
- Practice only these three tables this week
- Resource: https://www.mathsisfun.com/tables.html

Day 7: Review Everything
- Mix problems from Days 1-6
- Celebrate progress
- Identify what still needs work

DO NOT skip ahead. Mastery of basics is more important than covering more topics.

EMERGENCY ACTION 3: Eliminate Math Anxiety (Starting Now)

What to do: Create a completely safe, pressure-free environment for math practice.

{{studentName}} likely has significant math anxiety. Every time they see a math problem, they feel stress and fear. We need to break this association.

How to do it:
1. Never express frustration
2. Use these phrases:
   - "Let''s figure this out together"
   - "Making mistakes is how we learn"
   - "I''m proud of you for trying"
3. Avoid these phrases:
   - "This is easy"
   - "You should know this"
   - "Try harder"
4. Make it playful: Use games, rewards for effort
5. Keep sessions short: 20 minutes maximum

{{studentName}} Needs Professional Help:
These actions will help, but let''s be honest: {{studentName}} needs intensive, professional intervention.

At this level, self-paced programs aren''t enough. {{studentName}} needs:
- A dedicated teacher who understands learning difficulties
- 1-on-1 personalized instruction tailored to their exact level
- Patient, encouraging guidance that rebuilds confidence
- Systematic curriculum starting from absolute basics
- Weekly progress monitoring and curriculum adjustment

SCHROOL Elite Program provides exactly this:
- Dedicated mathematics teacher assigned to {{studentName}}
- Twice-weekly live Zoom sessions (1 hour each)
- Customized curriculum starting from {{studentName}}''s current level
- 24+ weeks of intensive support
- Direct parent-teacher communication

Investment: $5,584 upfront (SAVE $410) or $5,994 payment plan
Enroll: https://schrool.com/enroll/elite

Or call us now: 1800 SCHROOL
Speak with our team about {{studentName}}''s situation. We can start as early as next week.

Tomorrow: I''ll send you specific resources and a detailed week-by-week plan for the next month.

But don''t wait for tomorrow''s email. Do Emergency Action 1 TONIGHT. The 15-minute foundation assessment will tell you exactly where to start.

{{studentName}}''s mathematical future depends on the actions you take in the next few days. Let''s turn this around together.

With urgent concern and commitment to help,
The SCHROOL Team
1800 SCHROOL (call us now)
www.schrool.com

---
You''re receiving this email as part of our diagnostic test follow-up series.
Unsubscribe: {{unsubscribeLink}} | Privacy: https://schrool.com/privacy',
  1
);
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
-- Email 3 (Day 7) - Educational Content & Program Details
-- All 4 Tiers: Deep dive into what makes SCHROOL different

-- ============================================================================
-- TIER 1 (85%+): OLYMPIAD TRAINING METHODOLOGY
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 2, 1, 7,
  'Inside SCHROOL Elite: How We Train Olympiad Champions',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #667eea;">Dear {{parentName}},</h2>
<p>One week ago, {{studentName}} scored {{testScore}}% on our diagnostic test. You\'ve seen our success stories. Now let me show you <strong>how we actually train olympiad champions</strong>.</p>

<h3 style="color: #667eea;">The SCHROOL Elite Methodology (4 Pillars)</h3>

<h4>1. Problem-Solving Frameworks (Not Memorization)</h4>
<p>School teaches algorithms. We teach <strong>thinking systems</strong>:</p>
<ul>
<li><strong>Heuristics mastery:</strong> 12 core problem-solving strategies (simplify, work backwards, pattern recognition, etc.)</li>
<li><strong>Meta-cognition:</strong> Students learn to analyze WHICH strategy fits WHICH problem type</li>
<li><strong>Competition techniques:</strong> Time management, partial credit strategies, checking methods</li>
</ul>

<h4>2. Olympiad-Level Content (Beyond School Syllabus)</h4>
<p>We don\'t wait for school to catch up:</p>
<ul>
<li><strong>Number theory:</strong> Divisibility, primes, modular arithmetic</li>
<li><strong>Combinatorics:</strong> Counting principles, permutations, probability</li>
<li><strong>Geometry:</strong> Advanced properties, locus, transformations</li>
<li><strong>Algebra:</strong> Inequalities, functional equations, sequences</li>
</ul>

<h4>3. Competition Simulation</h4>
<p>Every month:</p>
<ul>
<li><strong>Mock olympiads:</strong> Timed tests mirroring SMO/RIPMWC/NMOS format</li>
<li><strong>Performance analysis:</strong> We track speed, accuracy, strategy selection</li>
<li><strong>Pressure training:</strong> Students learn to perform under competition stress</li>
</ul>

<h4>4. Personalized Coaching (1-on-1 or Max 4 Students)</h4>
<p>This is NOT a lecture hall:</p>
<ul>
<li><strong>Individual learning plans:</strong> Based on diagnostic results + ongoing assessments</li>
<li><strong>Real-time feedback:</strong> Tutors correct thinking errors immediately</li>
<li><strong>Adaptive difficulty:</strong> Problems scale with student progress</li>
</ul>

<h3 style="color: #667eea;">What {{studentName}} Will Experience</h3>
<p><strong>Week 1-4:</strong> Diagnostic deep-dive + heuristics foundation<br>
<strong>Week 5-12:</strong> Olympiad content introduction + first mock competition<br>
<strong>Week 13-24:</strong> Advanced problem-solving + competition preparation<br>
<strong>Week 25+:</strong> SMO/RIPMWC/NMOS qualification training</p>

<p><strong>Parent involvement:</strong> Monthly progress reports + quarterly parent-tutor conferences</p>

<div style="background: #f8f9ff; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0;">
<p><strong>Investment:</strong> Elite Small Group (4 students): $5,584/term | Elite 1-on-1: $5,994/term</p>
<p><strong>Timeline to olympiad qualification:</strong> 8-12 months for students starting at {{testScore}}%</p>
</div>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 16px 40px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Enroll {{studentName}} in Elite Program</a>
</p>

<p>Questions about our methodology? Reply to this email or call +65 8123 4567.</p>

<p>Best regards,<br><strong>Dr. Sarah Chen</strong><br>Program Director, SCHROOL Elite</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

One week ago, {{studentName}} scored {{testScore}}% on our diagnostic test. You\'ve seen our success stories. Now let me show you HOW we actually train olympiad champions.

THE SCHROOL ELITE METHODOLOGY (4 PILLARS)

1. PROBLEM-SOLVING FRAMEWORKS (Not Memorization)
School teaches algorithms. We teach thinking systems:
• Heuristics mastery: 12 core problem-solving strategies
• Meta-cognition: Students learn to analyze WHICH strategy fits WHICH problem type
• Competition techniques: Time management, partial credit strategies, checking methods

2. OLYMPIAD-LEVEL CONTENT (Beyond School Syllabus)
We don\'t wait for school to catch up:
• Number theory: Divisibility, primes, modular arithmetic
• Combinatorics: Counting principles, permutations, probability
• Geometry: Advanced properties, locus, transformations
• Algebra: Inequalities, functional equations, sequences

3. COMPETITION SIMULATION
Every month:
• Mock olympiads: Timed tests mirroring SMO/RIPMWC/NMOS format
• Performance analysis: We track speed, accuracy, strategy selection
• Pressure training: Students learn to perform under competition stress

4. PERSONALIZED COACHING (1-on-1 or Max 4 Students)
This is NOT a lecture hall:
• Individual learning plans: Based on diagnostic results + ongoing assessments
• Real-time feedback: Tutors correct thinking errors immediately
• Adaptive difficulty: Problems scale with student progress

WHAT {{studentName}} WILL EXPERIENCE:
Week 1-4: Diagnostic deep-dive + heuristics foundation
Week 5-12: Olympiad content introduction + first mock competition
Week 13-24: Advanced problem-solving + competition preparation
Week 25+: SMO/RIPMWC/NMOS qualification training

Parent involvement: Monthly progress reports + quarterly parent-tutor conferences

INVESTMENT: Elite Small Group (4 students): $5,584/term | Elite 1-on-1: $5,994/term
TIMELINE TO OLYMPIAD QUALIFICATION: 8-12 months for students starting at {{testScore}}%

ENROLL NOW: https://schrool.com/elite-enrollment

Questions about our methodology? Reply to this email or call +65 8123 4567.

Best regards,
Dr. Sarah Chen
Program Director, SCHROOL Elite

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 2 (70-84%): COMPREHENSIVE FOUNDATION BUILDING
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 2, 2, 7,
  'What Makes SCHROOL Different? (A Week After {{studentName}}\'s Test)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #4facfe;">Dear {{parentName}},</h2>
<p>It\'s been a week since {{studentName}} scored {{testScore}}%. You\'re probably comparing tuition centers now. Let me show you what makes SCHROOL different.</p>

<h3 style="color: #4facfe;">The SCHROOL Difference (What Parents Notice First)</h3>

<h4>1. Diagnostic-Driven Teaching (Not One-Size-Fits-All)</h4>
<p>Most centers teach the same curriculum to everyone. We don\'t:</p>
<ul>
<li><strong>Personalized learning plans:</strong> {{studentName}}\'s diagnostic revealed specific gaps{{#if weakTopics}} in {{weakTopics}}{{/if}}. We target THOSE first.</li>
<li><strong>Adaptive pacing:</strong> Strong topics move faster. Weak topics get extra time.</li>
<li><strong>Weekly micro-assessments:</strong> We track progress every session, not just at exams.</li>
</ul>

<h4>2. Problem-Solving Over Memorization</h4>
<p>School teaches "do this, then that." We teach <strong>WHY</strong>:</p>
<ul>
<li><strong>Conceptual understanding:</strong> Students explain their reasoning, not just show working</li>
<li><strong>Multiple methods:</strong> We teach 3-4 ways to solve each problem type</li>
<li><strong>Transfer skills:</strong> Students learn to apply concepts to unfamiliar problems</li>
</ul>

<h4>3. Small Class Sizes (8 Students Max in Standard, 4 in Elite)</h4>
<p>Compare to typical centers with 20-30 students:</p>
<ul>
<li><strong>Individual attention:</strong> Tutors know each student\'s name, strengths, weaknesses</li>
<li><strong>Question time:</strong> No student leaves confused—we answer every question</li>
<li><strong>Peer learning:</strong> Small groups enable collaborative problem-solving</li>
</ul>

<h4>4. Parent Communication (You\'ll Always Know Where {{studentName}} Stands)</h4>
<p>No surprises at report card time:</p>
<ul>
<li><strong>Weekly progress updates:</strong> Via parent portal + SMS alerts</li>
<li><strong>Monthly detailed reports:</strong> Topic-by-topic breakdown of mastery</li>
<li><strong>Quarterly parent-tutor meetings:</strong> Discuss strategy, goals, next steps</li>
</ul>

<h3 style="color: #4facfe;">Standard vs. Elite: Which for {{studentName}}?</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f0f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Feature</th>
<th style="padding: 10px; border: 1px solid #ddd;">Standard (8 students)</th>
<th style="padding: 10px; border: 1px solid #ddd;">Elite (4 students)</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Class size</td>
<td style="padding: 10px; border: 1px solid #ddd;">8 students</td>
<td style="padding: 10px; border: 1px solid #ddd;">4 students</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Curriculum</td>
<td style="padding: 10px; border: 1px solid #ddd;">School + enrichment</td>
<td style="padding: 10px; border: 1px solid #ddd;">School + olympiad prep</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Sessions/week</td>
<td style="padding: 10px; border: 1px solid #ddd;">1 session (2 hours)</td>
<td style="padding: 10px; border: 1px solid #ddd;">1-2 sessions (2-4 hours)</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Investment</td>
<td style="padding: 10px; border: 1px solid #ddd;">$997/term</td>
<td style="padding: 10px; border: 1px solid #ddd;">$5,584/term</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Best for</td>
<td style="padding: 10px; border: 1px solid #ddd;">Solid foundation + A grades</td>
<td style="padding: 10px; border: 1px solid #ddd;">Excellence + competitions</td>
</tr>
</table>

<div style="background: #fffbeb; padding: 20px; border-left: 4px solid #fbbf24; margin: 20px 0;">
<p><strong>For {{studentName}} ({{testScore}}%):</strong> Both programs work. Standard builds strong foundation. Elite accelerates to excellence. Not sure? Book free consultation—we\'ll recommend based on goals.</p>
</div>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 14px 30px; background: #4facfe; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 10px;">Enroll in Standard</a>
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 14px 30px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 10px;">Enroll in Elite</a>
</p>

<p>Questions? Reply or call +65 8123 4567.</p>

<p>Best regards,<br><strong>Mr. David Tan</strong><br>Senior Education Consultant</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

It\'s been a week since {{studentName}} scored {{testScore}}%. You\'re probably comparing tuition centers now. Let me show you what makes SCHROOL different.

THE SCHROOL DIFFERENCE

1. DIAGNOSTIC-DRIVEN TEACHING (Not One-Size-Fits-All)
Most centers teach the same curriculum to everyone. We don\'t:
• Personalized learning plans: {{studentName}}\'s diagnostic revealed specific gaps. We target THOSE first.
• Adaptive pacing: Strong topics move faster. Weak topics get extra time.
• Weekly micro-assessments: We track progress every session, not just at exams.

2. PROBLEM-SOLVING OVER MEMORIZATION
School teaches "do this, then that." We teach WHY:
• Conceptual understanding: Students explain their reasoning
• Multiple methods: We teach 3-4 ways to solve each problem type
• Transfer skills: Students learn to apply concepts to unfamiliar problems

3. SMALL CLASS SIZES (8 Max in Standard, 4 in Elite)
Compare to typical centers with 20-30 students:
• Individual attention: Tutors know each student\'s name, strengths, weaknesses
• Question time: No student leaves confused
• Peer learning: Small groups enable collaborative problem-solving

4. PARENT COMMUNICATION
No surprises at report card time:
• Weekly progress updates via parent portal + SMS
• Monthly detailed reports: Topic-by-topic breakdown
• Quarterly parent-tutor meetings

STANDARD VS. ELITE: WHICH FOR {{studentName}}?

STANDARD (8 students) - $997/term
• School + enrichment curriculum
• 1 session/week (2 hours)
• Best for: Solid foundation + A grades

ELITE (4 students) - $5,584/term
• School + olympiad prep curriculum
• 1-2 sessions/week (2-4 hours)
• Best for: Excellence + competitions

FOR {{studentName}} ({{testScore}}%): Both programs work. Standard builds strong foundation. Elite accelerates to excellence. Not sure? Book free consultation.

ENROLL NOW:
Standard: https://schrool.com/standard-enrollment
Elite: https://schrool.com/elite-enrollment

Questions? Reply or call +65 8123 4567.

Best regards,
Mr. David Tan
Senior Education Consultant

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 3 (55-69%): STRUCTURED GAP-CLOSING PROGRAM
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 2, 3, 7,
  'The Gap-Closing System That Saved 200+ Students ({{studentName}}\'s Roadmap)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #f5576c;">Dear {{parentName}},</h2>
<p>One week ago, {{studentName}} scored {{testScore}}%. That score tells me they have gaps—but gaps can be closed systematically.</p>

<p>Let me show you our <strong>Gap-Closing System</strong> that\'s helped 200+ students in the past 3 years.</p>

<h3 style="color: #f5576c;">The 4-Phase Gap-Closing System</h3>

<h4>Phase 1: Diagnostic Deep-Dive (Weeks 1-2)</h4>
<p>We don\'t guess. We test:</p>
<ul>
<li><strong>Topic-by-topic assessment:</strong> 12 core topics, 5-10 questions each</li>
<li><strong>Gap identification:</strong> We find EXACTLY where understanding broke down</li>
<li><strong>Priority ranking:</strong> Which gaps to close first (some block others)</li>
</ul>
<p><strong>Output:</strong> Personalized learning plan for {{studentName}}</p>

<h4>Phase 2: Foundation Rebuild (Weeks 3-8)</h4>
<p>We go back to basics—no shame, no shortcuts:</p>
<ul>
<li><strong>Concept re-teaching:</strong> Start from first principles, build up properly</li>
<li><strong>Worked examples:</strong> Step-by-step demonstrations with reasoning explained</li>
<li><strong>Guided practice:</strong> Tutor watches, corrects errors immediately</li>
<li><strong>Daily homework:</strong> 20-30 minutes, targeted at specific gaps</li>
</ul>
<p><strong>Milestone:</strong> Master foundational concepts in weak areas</p>

<h4>Phase 3: Application & Problem-Solving (Weeks 9-16)</h4>
<p>Now we build problem-solving skills:</p>
<ul>
<li><strong>Multi-step problems:</strong> Combining multiple concepts</li>
<li><strong>Word problems:</strong> Translating English to math</li>
<li><strong>Heuristics training:</strong> Systematic problem-solving strategies</li>
<li><strong>Timed practice:</strong> Building speed + accuracy</li>
</ul>
<p><strong>Milestone:</strong> Solve school-level problems independently</p>

<h4>Phase 4: Consolidation & Confidence (Weeks 17-24)</h4>
<p>Final push to mastery:</p>
<ul>
<li><strong>Mock exams:</strong> School format, timed conditions</li>
<li><strong>Error analysis:</strong> Why mistakes happen, how to prevent them</li>
<li><strong>Exam strategies:</strong> Time management, checking methods, partial credit</li>
<li><strong>Confidence building:</strong> Celebrating wins, tracking progress</li>
</ul>
<p><strong>Goal:</strong> Pass school exams with confidence</p>

<h3 style="color: #f5576c;">What Parents See (Timeline)</h3>
<ul>
<li><strong>Month 1:</strong> "My child finally understands fractions!"</li>
<li><strong>Month 2:</strong> "Homework takes 30 minutes, not 2 hours"</li>
<li><strong>Month 3:</strong> "First B grade in 2 years!"</li>
<li><strong>Month 4-6:</strong> "Consistent B/A grades + renewed confidence"</li>
</ul>

<div style="background: #fff5f7; padding: 20px; border-left: 4px solid #f5576c; margin: 20px 0;">
<p><strong>For {{studentName}} ({{testScore}}%):</strong></p>
<p>Diagnostic showed gaps{{#if weakTopics}} in: {{weakTopics}}{{/if}}. Our system will close these gaps in 4-6 months.</p>
<p><strong>Investment:</strong> Standard Program (8 students): $997/term<br>
<strong>Timeline:</strong> 6 months to consistent passing grades</p>
</div>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 16px 40px; background: #f5576c; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Enroll {{studentName}} NOW</a>
</p>

<p><strong>February intake starts Feb 3rd. Only 8 spots remaining.</strong></p>

<p>Questions about the gap-closing system? Reply or call +65 8123 4567.</p>

<p>Urgently,<br><strong>Ms. Jennifer Wong</strong><br>Head of Remedial Programs</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

One week ago, {{studentName}} scored {{testScore}}%. That score tells me they have gaps—but gaps can be closed systematically.

Let me show you our GAP-CLOSING SYSTEM that\'s helped 200+ students in the past 3 years.

THE 4-PHASE GAP-CLOSING SYSTEM

PHASE 1: DIAGNOSTIC DEEP-DIVE (Weeks 1-2)
We don\'t guess. We test:
• Topic-by-topic assessment: 12 core topics, 5-10 questions each
• Gap identification: We find EXACTLY where understanding broke down
• Priority ranking: Which gaps to close first
Output: Personalized learning plan for {{studentName}}

PHASE 2: FOUNDATION REBUILD (Weeks 3-8)
We go back to basics—no shame, no shortcuts:
• Concept re-teaching: Start from first principles
• Worked examples: Step-by-step with reasoning explained
• Guided practice: Tutor watches, corrects errors immediately
• Daily homework: 20-30 minutes, targeted at specific gaps
Milestone: Master foundational concepts in weak areas

PHASE 3: APPLICATION & PROBLEM-SOLVING (Weeks 9-16)
Now we build problem-solving skills:
• Multi-step problems: Combining multiple concepts
• Word problems: Translating English to math
• Heuristics training: Systematic problem-solving strategies
• Timed practice: Building speed + accuracy
Milestone: Solve school-level problems independently

PHASE 4: CONSOLIDATION & CONFIDENCE (Weeks 17-24)
Final push to mastery:
• Mock exams: School format, timed conditions
• Error analysis: Why mistakes happen, how to prevent them
• Exam strategies: Time management, checking methods
• Confidence building: Celebrating wins, tracking progress
Goal: Pass school exams with confidence

WHAT PARENTS SEE (TIMELINE)
Month 1: "My child finally understands fractions!"
Month 2: "Homework takes 30 minutes, not 2 hours"
Month 3: "First B grade in 2 years!"
Month 4-6: "Consistent B/A grades + renewed confidence"

FOR {{studentName}} ({{testScore}}%):
Diagnostic showed gaps{{#if weakTopics}} in: {{weakTopics}}{{/if}}. Our system will close these gaps in 4-6 months.

INVESTMENT: Standard Program (8 students): $997/term
TIMELINE: 6 months to consistent passing grades

ENROLL NOW: https://schrool.com/standard-enrollment

February intake starts Feb 3rd. Only 8 spots remaining.

Questions about the gap-closing system? Reply or call +65 8123 4567.

Urgently,
Ms. Jennifer Wong
Head of Remedial Programs

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 4 (<55%): CRISIS INTERVENTION PROTOCOL
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 2, 4, 7,
  'The Crisis Intervention Protocol ({{studentName}}\'s 6-Month Recovery Plan)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #c92a2a;">Dear {{parentName}},</h2>
<p>One week ago, {{studentName}} scored {{testScore}}%. I\'m not going to tell you "it\'s okay"—because it\'s not. But I AM going to show you the exact plan to fix this.</p>

<h3 style="color: #c92a2a;">The Crisis Intervention Protocol (Proven with 50+ Students)</h3>

<h4>Stage 1: Emergency Diagnostic (Week 1)</h4>
<p>We need to understand HOW BAD it is:</p>
<ul>
<li><strong>Comprehensive testing:</strong> Every topic from Primary 1 to current level</li>
<li><strong>Root cause analysis:</strong> Is it gaps, anxiety, learning differences, or all three?</li>
<li><strong>Psychological assessment:</strong> Math anxiety screening, confidence evaluation</li>
</ul>
<p><strong>Output:</strong> Crisis intervention plan with timeline</p>

<h4>Stage 2: Foundation Rebuild (Weeks 2-12)</h4>
<p>We go back as far as needed—even Primary 1 if necessary:</p>
<ul>
<li><strong>Elite 1-on-1 intensive:</strong> 3 sessions/week, 100% personalized</li>
<li><strong>Mastery-based progression:</strong> No moving forward until concept is solid</li>
<li><strong>Confidence building:</strong> Small wins, positive reinforcement, growth mindset</li>
<li><strong>Daily practice:</strong> 30-45 minutes, carefully scaffolded</li>
</ul>
<p><strong>Milestone:</strong> Solid foundation in basic arithmetic, fractions, decimals</p>

<h4>Stage 3: Skill Building (Weeks 13-24)</h4>
<p>Now we build up to grade level:</p>
<ul>
<li><strong>Systematic topic coverage:</strong> One topic at a time, mastery before moving on</li>
<li><strong>Problem-solving introduction:</strong> Simple heuristics, word problems</li>
<li><strong>Exam preparation:</strong> School format practice, time management</li>
<li><strong>Weekly assessments:</strong> Track progress, adjust plan as needed</li>
</ul>
<p><strong>Milestone:</strong> Reach passing grade on school-level content</p>

<h4>Stage 4: Consolidation (Weeks 25-36)</h4>
<p>Final push to independence:</p>
<ul>
<li><strong>Reduce sessions to 2/week:</strong> Build self-reliance</li>
<li><strong>Mock exams:</strong> School format, timed conditions</li>
<li><strong>Error prevention:</strong> Learn from mistakes, build checking habits</li>
<li><strong>Transition plan:</strong> Move to Standard program or continue Elite</li>
</ul>
<p><strong>Goal:</strong> Pass school exams independently</p>

<h3 style="color: #c92a2a;">Realistic Timeline for {{studentName}}</h3>
<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f5;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Milestone</th>
<th style="padding: 10px; border: 1px solid #ddd;">Timeline</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Solid basic arithmetic</td>
<td style="padding: 10px; border: 1px solid #ddd;">3 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Grade-level problem-solving</td>
<td style="padding: 10px; border: 1px solid #ddd;">6 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Pass school exams (50%+)</td>
<td style="padding: 10px; border: 1px solid #ddd;">8-10 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Consistent passing grades</td>
<td style="padding: 10px; border: 1px solid #ddd;">12 months</td>
</tr>
</table>

<div style="background: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 20px 0;">
<p style="font-size: 18px; color: #991b1b; font-weight: bold;">⚠️ CRITICAL DECISION POINT</p>
<p style="color: #991b1b;">If we start NOW: 8-10 months to passing grade.<br>
If we wait 3 months: 15-18 months to passing grade.<br>
If we wait 6 months: May be too late for PSLE/O-levels.</p>
<p style="color: #991b1b;">This is not scare tactics. This is mathematics.</p>
</div>

<p><strong>Investment for Crisis Intervention:</strong><br>
Elite 1-on-1 Intensive (3 sessions/week): $5,994/term<br>
Duration: 2-3 terms (6-9 months minimum)</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment?intensive=true" style="display: inline-block; padding: 18px 50px; background: #c92a2a; color: #fff; text-decoration: none; border-radius: 6px; font-size: 20px; font-weight: bold;">ENROLL {{studentName}} IMMEDIATELY</a>
</p>

<p><strong>Emergency slots: 3 available this month.</strong></p>

<p>This is urgent. Call +65 8123 4567 NOW to speak with our crisis intervention specialist.</p>

<p>With urgency,<br><strong>Dr. Michael Lim</strong><br>Director of Crisis Intervention<br>Former MOE Master Teacher</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

One week ago, {{studentName}} scored {{testScore}}%. I\'m not going to tell you "it\'s okay"—because it\'s not. But I AM going to show you the exact plan to fix this.

THE CRISIS INTERVENTION PROTOCOL (Proven with 50+ Students)

STAGE 1: EMERGENCY DIAGNOSTIC (Week 1)
We need to understand HOW BAD it is:
• Comprehensive testing: Every topic from Primary 1 to current level
• Root cause analysis: Gaps, anxiety, learning differences?
• Psychological assessment: Math anxiety screening
Output: Crisis intervention plan with timeline

STAGE 2: FOUNDATION REBUILD (Weeks 2-12)
We go back as far as needed—even Primary 1 if necessary:
• Elite 1-on-1 intensive: 3 sessions/week, 100% personalized
• Mastery-based progression: No moving forward until concept is solid
• Confidence building: Small wins, positive reinforcement
• Daily practice: 30-45 minutes, carefully scaffolded
Milestone: Solid foundation in basic arithmetic, fractions, decimals

STAGE 3: SKILL BUILDING (Weeks 13-24)
Now we build up to grade level:
• Systematic topic coverage: One topic at a time
• Problem-solving introduction: Simple heuristics, word problems
• Exam preparation: School format practice
• Weekly assessments: Track progress, adjust plan
Milestone: Reach passing grade on school-level content

STAGE 4: CONSOLIDATION (Weeks 25-36)
Final push to independence:
• Reduce sessions to 2/week: Build self-reliance
• Mock exams: School format, timed conditions
• Error prevention: Learn from mistakes
• Transition plan: Move to Standard program or continue Elite
Goal: Pass school exams independently

REALISTIC TIMELINE FOR {{studentName}}:
• Solid basic arithmetic: 3 months
• Grade-level problem-solving: 6 months
• Pass school exams (50%+): 8-10 months
• Consistent passing grades: 12 months

⚠️ CRITICAL DECISION POINT
If we start NOW: 8-10 months to passing grade.
If we wait 3 months: 15-18 months to passing grade.
If we wait 6 months: May be too late for PSLE/O-levels.

This is not scare tactics. This is mathematics.

INVESTMENT FOR CRISIS INTERVENTION:
Elite 1-on-1 Intensive (3 sessions/week): $5,994/term
Duration: 2-3 terms (6-9 months minimum)

ENROLL NOW: https://schrool.com/elite-enrollment?intensive=true

Emergency slots: 3 available this month.

This is urgent. Call +65 8123 4567 NOW to speak with our crisis intervention specialist.

With urgency,
Dr. Michael Lim
Director of Crisis Intervention
Former MOE Master Teacher

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);
-- Email 4 (Day 10) - Urgency Escalation & Enrollment Deadlines
-- All 4 Tiers: Limited spots, February intake closing, FOMO triggers

-- ============================================================================
-- TIER 1 (85%+): OLYMPIAD SPOTS FILLING FAST
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 1, 10,
  '{{studentName}}\'s Olympiad Spot: Only 2 Elite Groups Left for February',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #667eea;">Dear {{parentName}},</h2>
<p>Quick update: It\'s been 10 days since {{studentName}} scored {{testScore}}% on our diagnostic test.</p>

<p>I need to be direct: <strong>We have only 2 Elite Small Groups (4 students each) available for February intake.</strong></p>

<h3 style="color: #667eea;">Why This Matters for {{studentName}}</h3>
<p>Students scoring 85%+ who join Elite in February typically:</p>
<ul>
<li><strong>Qualify for SMO by June:</strong> 6 months of intensive training</li>
<li><strong>Compete in RIPMWC by August:</strong> Raffles Institution competition</li>
<li><strong>Target NMOS by October:</strong> National Mathematical Olympiad</li>
</ul>

<p>Students who wait until March/April miss the February-June qualification window. They have to wait until next year.</p>

<h3 style="color: #667eea;">Current Enrollment Status (As of Today)</h3>
<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f8f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Program</th>
<th style="padding: 10px; border: 1px solid #ddd;">Total Spots</th>
<th style="padding: 10px; border: 1px solid #ddd;">Filled</th>
<th style="padding: 10px; border: 1px solid #ddd;">Remaining</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Elite Small Group (4 students)</td>
<td style="padding: 10px; border: 1px solid #ddd;">16 (4 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;">8</td>
<td style="padding: 10px; border: 1px solid #ddd;"><strong style="color: #dc2626;">8 (2 groups)</strong></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Elite 1-on-1</td>
<td style="padding: 10px; border: 1px solid #ddd;">12 slots</td>
<td style="padding: 10px; border: 1px solid #ddd;">9</td>
<td style="padding: 10px; border: 1px solid #ddd;"><strong style="color: #dc2626;">3 slots</strong></td>
</tr>
</table>

<p><strong>Deadline: February 1st (4 days from now)</strong></p>

<div style="background: #fef2f2; border: 2px solid #dc2626; padding: 20px; margin: 20px 0;">
<p style="color: #991b1b; font-weight: bold;">⚠️ What Happens If You Wait</p>
<p style="color: #991b1b;">March intake: Smaller groups (only 2 groups of 4), later start means missing June olympiad season<br>
April intake: No olympiad prep groups (too late for 2026 season), only 1-on-1 available</p>
</div>

<p><strong>For {{studentName}} specifically:</strong></p>
<p>Diagnostic score of {{testScore}}% suggests strong olympiad potential. February start gives them 6 months to prepare for SMO qualification. March start cuts that to 4 months—significantly harder.</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 18px 50px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-size: 20px; font-weight: bold;">SECURE {{studentName}}\'S SPOT NOW</a>
</p>

<p style="text-align: center; font-size: 14px; color: #666;">Investment: Elite Small Group $5,584/term | Elite 1-on-1 $5,994/term</p>

<p>Questions? Call <strong>+65 8123 4567</strong> (mention "February Elite urgency")</p>

<p>Best regards,<br><strong>Dr. Sarah Chen</strong><br>Program Director, SCHROOL Elite</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

Quick update: It\'s been 10 days since {{studentName}} scored {{testScore}}% on our diagnostic test.

I need to be direct: WE HAVE ONLY 2 ELITE SMALL GROUPS (4 students each) AVAILABLE FOR FEBRUARY INTAKE.

WHY THIS MATTERS FOR {{studentName}}

Students scoring 85%+ who join Elite in February typically:
• Qualify for SMO by June: 6 months of intensive training
• Compete in RIPMWC by August: Raffles Institution competition
• Target NMOS by October: National Mathematical Olympiad

Students who wait until March/April miss the February-June qualification window. They have to wait until next year.

CURRENT ENROLLMENT STATUS (As of Today)

Elite Small Group (4 students):
- Total spots: 16 (4 groups)
- Filled: 8
- REMAINING: 8 (2 groups)

Elite 1-on-1:
- Total slots: 12
- Filled: 9
- REMAINING: 3 slots

DEADLINE: February 1st (4 days from now)

⚠️ WHAT HAPPENS IF YOU WAIT
March intake: Smaller groups (only 2 groups of 4), later start means missing June olympiad season
April intake: No olympiad prep groups (too late for 2026 season), only 1-on-1 available

FOR {{studentName}} SPECIFICALLY:
Diagnostic score of {{testScore}}% suggests strong olympiad potential. February start gives them 6 months to prepare for SMO qualification. March start cuts that to 4 months—significantly harder.

SECURE SPOT NOW: https://schrool.com/elite-enrollment

Investment: Elite Small Group $5,584/term | Elite 1-on-1 $5,994/term

Questions? Call +65 8123 4567 (mention "February Elite urgency")

Best regards,
Dr. Sarah Chen
Program Director, SCHROOL Elite

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 2 (70-84%): FEBRUARY INTAKE CLOSING
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 2, 10,
  'February Intake Update: {{studentName}}\'s Program Options (Closing Soon)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #4facfe;">Dear {{parentName}},</h2>
<p>It\'s been 10 days since {{studentName}}\'s diagnostic test ({{testScore}}%). I wanted to give you an enrollment update.</p>

<h3 style="color: #4facfe;">February Intake Status (Updated Today)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f0f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Program</th>
<th style="padding: 10px; border: 1px solid #ddd;">Spots Available</th>
<th style="padding: 10px; border: 1px solid #ddd;">Status</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Standard (8 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">12 spots</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #16a34a;">✓ Available</span></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite Small Group (4 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">8 spots (2 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #dc2626;">⚠️ Filling Fast</span></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite 1-on-1</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">3 slots</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #dc2626;">⚠️ Almost Full</span></td>
</tr>
</table>

<p><strong>Enrollment deadline: February 1st (4 days from now)</strong></p>

<h3 style="color: #4facfe;">Which Program for {{studentName}}? (Quick Decision Guide)</h3>

<div style="background: #f0f9ff; padding: 20px; border-left: 4px solid #4facfe; margin: 20px 0;">
<p><strong>Choose Standard ($997/term) if:</strong></p>
<ul>
<li>Goal is solid A grades in school exams</li>
<li>{{studentName}} works well in small groups</li>
<li>Budget is a consideration</li>
<li>You want comprehensive foundation building</li>
</ul>
</div>

<div style="background: #f8f9ff; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0;">
<p><strong>Choose Elite ($5,584/term) if:</strong></p>
<ul>
<li>Goal is excellence + competition preparation</li>
<li>{{studentName}} needs more personalized attention</li>
<li>You want accelerated learning pace</li>
<li>Targeting GEP or olympiad qualifications</li>
</ul>
</div>

<h3 style="color: #4facfe;">What Other Parents Are Saying (This Week)</h3>

<p style="font-style: italic; color: #555;">"We enrolled our daughter (diagnostic: 78%) in Standard program last week. The first session was amazing—she finally understood fractions! Wish we\'d started sooner." - Mrs. Tan, Ang Mo Kio</p>

<p style="font-style: italic; color: #555;">"My son (diagnostic: 74%) joined Elite Small Group. The 4-student setup is perfect—he gets individual attention but also learns from peers. Worth every dollar." - Mr. Lim, Bishan</p>

<div style="background: #fffbeb; border: 2px solid #f59e0b; padding: 20px; margin: 20px 0;">
<p style="color: #92400e; font-weight: bold;">⏰ Time-Sensitive Decision</p>
<p style="color: #92400e;">February intake starts Feb 3rd. Enrollment closes Feb 1st (4 days). March intake is smaller and starts 4 weeks later—that\'s 4 weeks of learning {{studentName}} will miss.</p>
</div>

<p><strong>For {{studentName}} ({{testScore}}%):</strong> Both programs work. Standard is comprehensive and affordable. Elite is intensive and accelerated. Not sure? Call us—we\'ll recommend based on your goals.</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 16px 35px; background: #4facfe; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 10px 10px 0;">Enroll in Standard ($997)</a>
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 16px 35px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 0 10px 10px;">Enroll in Elite ($5,584)</a>
</p>

<p>Questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p>

<p>Best regards,<br><strong>Mr. David Tan</strong><br>Senior Education Consultant</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

It\'s been 10 days since {{studentName}}\'s diagnostic test ({{testScore}}%). I wanted to give you an enrollment update.

FEBRUARY INTAKE STATUS (Updated Today)

Standard (8 students): 12 spots - ✓ Available
Elite Small Group (4 students): 8 spots (2 groups) - ⚠️ Filling Fast
Elite 1-on-1: 3 slots - ⚠️ Almost Full

ENROLLMENT DEADLINE: February 1st (4 days from now)

WHICH PROGRAM FOR {{studentName}}? (Quick Decision Guide)

CHOOSE STANDARD ($997/term) IF:
• Goal is solid A grades in school exams
• {{studentName}} works well in small groups
• Budget is a consideration
• You want comprehensive foundation building

CHOOSE ELITE ($5,584/term) IF:
• Goal is excellence + competition preparation
• {{studentName}} needs more personalized attention
• You want accelerated learning pace
• Targeting GEP or olympiad qualifications

WHAT OTHER PARENTS ARE SAYING (This Week)

"We enrolled our daughter (diagnostic: 78%) in Standard program last week. The first session was amazing—she finally understood fractions! Wish we\'d started sooner." - Mrs. Tan, Ang Mo Kio

"My son (diagnostic: 74%) joined Elite Small Group. The 4-student setup is perfect—he gets individual attention but also learns from peers. Worth every dollar." - Mr. Lim, Bishan

⏰ TIME-SENSITIVE DECISION
February intake starts Feb 3rd. Enrollment closes Feb 1st (4 days). March intake is smaller and starts 4 weeks later—that\'s 4 weeks of learning {{studentName}} will miss.

FOR {{studentName}} ({{testScore}}%): Both programs work. Standard is comprehensive and affordable. Elite is intensive and accelerated. Not sure? Call us—we\'ll recommend based on your goals.

ENROLL NOW:
Standard: https://schrool.com/standard-enrollment ($997/term)
Elite: https://schrool.com/elite-enrollment ($5,584/term)

Questions? Call +65 8123 4567 or reply to this email.

Best regards,
Mr. David Tan
Senior Education Consultant

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 3 (55-69%): URGENT ENROLLMENT DEADLINE
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 3, 10,
  'URGENT: {{studentName}}\'s Gap Is Widening Every Day (February Deadline: 4 Days)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #f5576c;">Dear {{parentName}},</h2>
<p>I need to be blunt: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and we haven\'t heard from you.</p>

<p>In those 10 days, {{studentName}}\'s classmates have moved forward. The gap is widening.</p>

<h3 style="color: #f5576c;">The Math of Waiting (Cold, Hard Numbers)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f7;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">If you enroll...</th>
<th style="padding: 10px; border: 1px solid #ddd;">Time to passing grade</th>
<th style="padding: 10px; border: 1px solid #ddd;">Sessions needed</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>This week (Feb 1st)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">4-6 months</td>
<td style="padding: 10px; border: 1px solid #ddd;">16-24 sessions</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">March (4 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">6-8 months</td>
<td style="padding: 10px; border: 1px solid #ddd;">24-32 sessions</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">April (8 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">8-12 months</td>
<td style="padding: 10px; border: 1px solid #ddd;">32-48 sessions</td>
</tr>
</table>

<p><strong>Why?</strong> Because gaps compound. Every week without intervention, {{studentName}} falls further behind. Catching up takes exponentially longer.</p>

<div style="background: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 20px 0;">
<p style="font-size: 18px; color: #991b1b; font-weight: bold;">🚨 FEBRUARY DEADLINE: 4 DAYS</p>
<p style="color: #991b1b;">Standard program (8 students): 12 spots remaining<br>
Classes start Feb 3rd<br>
Enrollment closes Feb 1st</p>
<p style="color: #991b1b; font-weight: bold;">If you miss this deadline, next intake is March 3rd—4 more weeks of falling behind.</p>
</div>

<h3 style="color: #f5576c;">What Happens in February Intake (First 4 Weeks)</h3>
<ul>
<li><strong>Week 1:</strong> Diagnostic deep-dive, identify ALL gaps, create personalized plan</li>
<li><strong>Week 2:</strong> Start foundation rebuild in weakest areas{{#if weakTopics}} ({{weakTopics}}){{/if}}</li>
<li><strong>Week 3:</strong> Intensive practice, confidence building, first small wins</li>
<li><strong>Week 4:</strong> Assessment, adjust plan, parents see first progress report</li>
</ul>

<p><strong>By end of February:</strong> {{studentName}} will have closed 20-30% of the gap. Classmates who wait until March will be starting from zero.</p>

<h3 style="color: #f5576c;">Real Parent Question (From This Week)</h3>
<p style="font-style: italic; color: #555;">"My daughter scored 61% on your diagnostic. I wanted to wait until after CNY to decide. But then I calculated: if I wait 2 months, she\'ll need 4 extra months to catch up. That\'s 2 months of waiting costing 4 months of time. We enrolled immediately." - Mrs. Wong, Tampines</p>

<p><strong>Investment: $997/term (Standard program, 8 students)</strong><br>
<strong>Timeline: 4-6 months to passing grade if we start NOW</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 20px 60px; background: #f5576c; color: #fff; text-decoration: none; border-radius: 6px; font-size: 22px; font-weight: bold;">ENROLL {{studentName}} NOW</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">DEADLINE: February 1st (4 days) | 12 spots remaining</p>

<p>This is urgent. Call <strong>+65 8123 4567</strong> NOW.</p>

<p>Urgently,<br><strong>Ms. Jennifer Wong</strong><br>Head of Remedial Programs</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I need to be blunt: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and we haven\'t heard from you.

In those 10 days, {{studentName}}\'s classmates have moved forward. The gap is widening.

THE MATH OF WAITING (Cold, Hard Numbers)

If you enroll THIS WEEK (Feb 1st):
- Time to passing grade: 4-6 months
- Sessions needed: 16-24 sessions

If you enroll in MARCH (4 weeks later):
- Time to passing grade: 6-8 months
- Sessions needed: 24-32 sessions

If you enroll in APRIL (8 weeks later):
- Time to passing grade: 8-12 months
- Sessions needed: 32-48 sessions

WHY? Because gaps compound. Every week without intervention, {{studentName}} falls further behind. Catching up takes exponentially longer.

🚨 FEBRUARY DEADLINE: 4 DAYS

Standard program (8 students): 12 spots remaining
Classes start Feb 3rd
Enrollment closes Feb 1st

If you miss this deadline, next intake is March 3rd—4 more weeks of falling behind.

WHAT HAPPENS IN FEBRUARY INTAKE (First 4 Weeks)

Week 1: Diagnostic deep-dive, identify ALL gaps, create personalized plan
Week 2: Start foundation rebuild in weakest areas{{#if weakTopics}} ({{weakTopics}}){{/if}}
Week 3: Intensive practice, confidence building, first small wins
Week 4: Assessment, adjust plan, parents see first progress report

BY END OF FEBRUARY: {{studentName}} will have closed 20-30% of the gap. Classmates who wait until March will be starting from zero.

REAL PARENT QUESTION (From This Week)

"My daughter scored 61% on your diagnostic. I wanted to wait until after CNY to decide. But then I calculated: if I wait 2 months, she\'ll need 4 extra months to catch up. That\'s 2 months of waiting costing 4 months of time. We enrolled immediately." - Mrs. Wong, Tampines

INVESTMENT: $997/term (Standard program, 8 students)
TIMELINE: 4-6 months to passing grade if we start NOW

ENROLL NOW: https://schrool.com/standard-enrollment

DEADLINE: February 1st (4 days) | 12 spots remaining

This is urgent. Call +65 8123 4567 NOW.

Urgently,
Ms. Jennifer Wong
Head of Remedial Programs

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 4 (<55%): EMERGENCY INTERVENTION DEADLINE
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 4, 10,
  'FINAL WARNING: {{studentName}}\'s Academic Crisis (Emergency Slots: 3 Left)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #c92a2a;">Dear {{parentName}},</h2>
<p>I\'m writing this email with genuine concern: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and I haven\'t heard from you.</p>

<p><strong>This is not a sales email. This is an intervention.</strong></p>

<h3 style="color: #c92a2a;">What\'s Happening Right Now (The Reality)</h3>

<p>In the 10 days since the diagnostic test:</p>
<ul>
<li>{{studentName}}\'s class has covered 2-3 new topics</li>
<li>The gap between {{studentName}} and classmates has widened by approximately 10-15%</li>
<li>Math anxiety (if present) has likely increased</li>
<li>Confidence has likely decreased further</li>
</ul>

<p><strong>Every day without intervention makes recovery harder and longer.</strong></p>

<div style="background: #fef2f2; border: 4px solid #dc2626; padding: 30px; margin: 20px 0;">
<p style="font-size: 20px; color: #991b1b; font-weight: bold;">🚨 EMERGENCY INTERVENTION DEADLINE</p>
<p style="font-size: 16px; color: #991b1b;">Elite 1-on-1 Intensive (3 sessions/week): <strong>3 emergency slots remaining</strong><br>
Deadline: <strong>February 1st (4 days)</strong><br>
Start date: <strong>February 3rd</strong></p>
<p style="font-size: 16px; color: #991b1b; font-weight: bold;">If these 3 slots fill, next availability is April (8 weeks away).</p>
</div>

<h3 style="color: #c92a2a;">The Cost of Waiting (Brutal Honesty)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f5;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">If you start...</th>
<th style="padding: 10px; border: 1px solid #ddd;">Recovery timeline</th>
<th style="padding: 10px; border: 1px solid #ddd;">Total investment</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>February 3rd</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">8-10 months to passing</td>
<td style="padding: 10px; border: 1px solid #ddd;">$17,982 (3 terms)</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">April (8 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">12-15 months to passing</td>
<td style="padding: 10px; border: 1px solid #ddd;">$23,976 (4 terms)</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">June (16 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">15-18 months to passing</td>
<td style="padding: 10px; border: 1px solid #ddd;">$29,970 (5 terms)</td>
</tr>
</table>

<p><strong>Waiting doesn\'t save money. It costs MORE money and MORE time.</strong></p>

<h3 style="color: #c92a2a;">What February Intensive Looks Like (First Month)</h3>

<p><strong>Week 1:</strong> Emergency diagnostic (every topic from P1 to current), psychological assessment, crisis intervention plan</p>

<p><strong>Weeks 2-4:</strong> Foundation rebuild (3 sessions/week, 2 hours each):</p>
<ul>
<li>Monday: Core concepts + guided practice</li>
<li>Wednesday: Application + problem-solving</li>
<li>Friday: Review + confidence building</li>
<li>Daily homework: 30-45 minutes (carefully scaffolded)</li>
<li>Weekly parent updates: Progress, challenges, next steps</li>
</ul>

<p><strong>By end of February:</strong> {{studentName}} will have rebuilt foundational understanding in 2-3 critical areas. Confidence will start returning. Parents will see first signs of hope.</p>

<h3 style="color: #c92a2a;">A Message from Dr. Michael Lim (Crisis Intervention Director)</h3>

<p style="font-style: italic; color: #555; background: #f9fafb; padding: 20px; border-left: 4px solid #c92a2a;">"I\'ve worked with 50+ students scoring below 55%. The ones who started immediately recovered in 8-12 months. The ones who waited 3-6 months? Some never fully recovered. Some had to drop to Foundation level. Some developed permanent math anxiety. Please don\'t let {{studentName}} become a cautionary tale. We can help—but only if you act NOW." - Dr. Michael Lim, Former MOE Master Teacher</p>

<p><strong>Investment: Elite 1-on-1 Intensive (3 sessions/week): $5,994/term</strong><br>
<strong>Duration: 2-3 terms minimum (6-9 months)</strong><br>
<strong>Expected outcome: Passing grade (50%+) within 8-10 months</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment?intensive=true" style="display: inline-block; padding: 22px 70px; background: #c92a2a; color: #fff; text-decoration: none; border-radius: 6px; font-size: 24px; font-weight: bold;">ENROLL {{studentName}} IMMEDIATELY</a>
</p>

<p style="text-align: center; font-size: 18px; color: #dc2626; font-weight: bold;">EMERGENCY SLOTS: 3 remaining | DEADLINE: February 1st (4 days)</p>

<p><strong>This is the last email before we release these emergency slots to the waitlist.</strong></p>

<p>Call <strong>+65 8123 4567</strong> NOW. Ask for Dr. Michael Lim. Mention "{{studentName}} emergency intervention."</p>

<p>With urgency and concern,<br><strong>Dr. Michael Lim</strong><br>Director of Crisis Intervention<br>Former MOE Master Teacher</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I\'m writing this email with genuine concern: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and I haven\'t heard from you.

THIS IS NOT A SALES EMAIL. THIS IS AN INTERVENTION.

WHAT\'S HAPPENING RIGHT NOW (The Reality)

In the 10 days since the diagnostic test:
• {{studentName}}\'s class has covered 2-3 new topics
• The gap between {{studentName}} and classmates has widened by approximately 10-15%
• Math anxiety (if present) has likely increased
• Confidence has likely decreased further

EVERY DAY WITHOUT INTERVENTION MAKES RECOVERY HARDER AND LONGER.

🚨 EMERGENCY INTERVENTION DEADLINE

Elite 1-on-1 Intensive (3 sessions/week): 3 EMERGENCY SLOTS REMAINING
Deadline: February 1st (4 days)
Start date: February 3rd

If these 3 slots fill, next availability is April (8 weeks away).

THE COST OF WAITING (Brutal Honesty)

If you start FEBRUARY 3rd:
- Recovery timeline: 8-10 months to passing
- Total investment: $17,982 (3 terms)

If you start APRIL (8 weeks later):
- Recovery timeline: 12-15 months to passing
- Total investment: $23,976 (4 terms)

If you start JUNE (16 weeks later):
- Recovery timeline: 15-18 months to passing
- Total investment: $29,970 (5 terms)

WAITING DOESN\'T SAVE MONEY. IT COSTS MORE MONEY AND MORE TIME.

WHAT FEBRUARY INTENSIVE LOOKS LIKE (First Month)

Week 1: Emergency diagnostic (every topic from P1 to current), psychological assessment, crisis intervention plan

Weeks 2-4: Foundation rebuild (3 sessions/week, 2 hours each):
• Monday: Core concepts + guided practice
• Wednesday: Application + problem-solving
• Friday: Review + confidence building
• Daily homework: 30-45 minutes (carefully scaffolded)
• Weekly parent updates: Progress, challenges, next steps

BY END OF FEBRUARY: {{studentName}} will have rebuilt foundational understanding in 2-3 critical areas. Confidence will start returning. Parents will see first signs of hope.

A MESSAGE FROM DR. MICHAEL LIM (Crisis Intervention Director)

"I\'ve worked with 50+ students scoring below 55%. The ones who started immediately recovered in 8-12 months. The ones who waited 3-6 months? Some never fully recovered. Some had to drop to Foundation level. Some developed permanent math anxiety. Please don\'t let {{studentName}} become a cautionary tale. We can help—but only if you act NOW." - Dr. Michael Lim, Former MOE Master Teacher

INVESTMENT: Elite 1-on-1 Intensive (3 sessions/week): $5,994/term
DURATION: 2-3 terms minimum (6-9 months)
EXPECTED OUTCOME: Passing grade (50%+) within 8-10 months

ENROLL NOW: https://schrool.com/elite-enrollment?intensive=true

EMERGENCY SLOTS: 3 remaining | DEADLINE: February 1st (4 days)

This is the last email before we release these emergency slots to the waitlist.

Call +65 8123 4567 NOW. Ask for Dr. Michael Lim. Mention "{{studentName}} emergency intervention."

With urgency and concern,
Dr. Michael Lim
Director of Crisis Intervention
Former MOE Master Teacher

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);
-- Email 5 (Day 14) - Strong FOMO & Last Chance Messaging
-- All 4 Tiers: Final push before Email 6 (absolute last chance)

-- ============================================================================
-- TIER 1 (85%+): OLYMPIAD OPPORTUNITY CLOSING
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 4, 1, 14,
  'Last Chance: {{studentName}}\'s Olympiad Window Closes Tomorrow',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #667eea;">Dear {{parentName}},</h2>
<p>Two weeks ago, {{studentName}} scored {{testScore}}%—showing clear olympiad potential.</p>

<p>Tomorrow (February 1st) is the last day to enroll in our Elite program for February intake.</p>

<p><strong>After tomorrow, the next olympiad-prep intake is June—4 months away.</strong></p>

<h3 style="color: #667eea;">What {{studentName}} Will Miss (If You Wait Until June)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f8f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Milestone</th>
<th style="padding: 10px; border: 1px solid #ddd;">Feb Start</th>
<th style="padding: 10px; border: 1px solid #ddd;">June Start</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">SMO Qualification Round</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #16a34a;">✓ June 2026</span></td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #dc2626;">✗ Missed (June 2027)</span></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">RIPMWC Competition</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #16a34a;">✓ August 2026</span></td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #dc2626;">✗ Missed (August 2027)</span></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">NMOS Qualification</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #16a34a;">✓ October 2026</span></td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #dc2626;">✗ Missed (October 2027)</span></td>
</tr>
</table>

<p><strong>Waiting until June means {{studentName}} loses an entire competition year.</strong></p>

<div style="background: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 20px 0;">
<p style="font-size: 20px; color: #991b1b; font-weight: bold;">⏰ FINAL ENROLLMENT WINDOW</p>
<p style="font-size: 16px; color: #991b1b;">Elite Small Group (4 students): <strong>1 group left (4 spots)</strong><br>
Elite 1-on-1: <strong>2 slots left</strong><br>
Deadline: <strong>Tomorrow, February 1st, 11:59 PM</strong></p>
</div>

<h3 style="color: #667eea;">What Other Parents Did (This Week)</h3>

<p style="font-style: italic; color: #555;">"My son scored 88% on the diagnostic. I almost waited until March. Then I realized: March means missing SMO qualification window. We enrolled yesterday. Best decision." - Mrs. Chen, Bukit Timah</p>

<p style="font-style: italic; color: #555;">"We hesitated because of the investment ($5,584). But when I calculated the cost of waiting (entire competition year lost), it was obvious. Enrolled in Elite 1-on-1 this morning." - Mr. Tan, Clementi</p>

<h3 style="color: #667eea;">The Decision</h3>

<p>You have two options:</p>

<p><strong>Option 1: Enroll by tomorrow (Feb 1st)</strong><br>
→ {{studentName}} starts Feb 3rd<br>
→ 6 months to SMO qualification<br>
→ Compete in 2026 olympiad season<br>
→ Investment: $5,584/term (Elite Small Group) or $5,994/term (Elite 1-on-1)</p>

<p><strong>Option 2: Wait until June intake</strong><br>
→ {{studentName}} starts June 2nd<br>
→ Miss entire 2026 competition season<br>
→ Compete in 2027 olympiad season (1 year later)<br>
→ Same investment, but 4 months of opportunity cost</p>

<p><strong>Which option makes sense for {{studentName}}?</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 20px 60px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-size: 22px; font-weight: bold;">ENROLL {{studentName}} BEFORE TOMORROW</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">DEADLINE: Tomorrow, Feb 1st, 11:59 PM | 6 spots remaining</p>

<p>Final questions? Call <strong>+65 8123 4567</strong> (available until 10 PM tonight).</p>

<p>Best regards,<br><strong>Dr. Sarah Chen</strong><br>Program Director, SCHROOL Elite</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

Two weeks ago, {{studentName}} scored {{testScore}}%—showing clear olympiad potential.

Tomorrow (February 1st) is the last day to enroll in our Elite program for February intake.

AFTER TOMORROW, THE NEXT OLYMPIAD-PREP INTAKE IS JUNE—4 MONTHS AWAY.

WHAT {{studentName}} WILL MISS (If You Wait Until June)

SMO Qualification Round:
- Feb Start: ✓ June 2026
- June Start: ✗ Missed (June 2027)

RIPMWC Competition:
- Feb Start: ✓ August 2026
- June Start: ✗ Missed (August 2027)

NMOS Qualification:
- Feb Start: ✓ October 2026
- June Start: ✗ Missed (October 2027)

WAITING UNTIL JUNE MEANS {{studentName}} LOSES AN ENTIRE COMPETITION YEAR.

⏰ FINAL ENROLLMENT WINDOW

Elite Small Group (4 students): 1 group left (4 spots)
Elite 1-on-1: 2 slots left
Deadline: Tomorrow, February 1st, 11:59 PM

WHAT OTHER PARENTS DID (This Week)

"My son scored 88% on the diagnostic. I almost waited until March. Then I realized: March means missing SMO qualification window. We enrolled yesterday. Best decision." - Mrs. Chen, Bukit Timah

"We hesitated because of the investment ($5,584). But when I calculated the cost of waiting (entire competition year lost), it was obvious. Enrolled in Elite 1-on-1 this morning." - Mr. Tan, Clementi

THE DECISION

You have two options:

OPTION 1: Enroll by tomorrow (Feb 1st)
→ {{studentName}} starts Feb 3rd
→ 6 months to SMO qualification
→ Compete in 2026 olympiad season
→ Investment: $5,584/term (Elite Small Group) or $5,994/term (Elite 1-on-1)

OPTION 2: Wait until June intake
→ {{studentName}} starts June 2nd
→ Miss entire 2026 competition season
→ Compete in 2027 olympiad season (1 year later)
→ Same investment, but 4 months of opportunity cost

Which option makes sense for {{studentName}}?

ENROLL NOW: https://schrool.com/elite-enrollment

DEADLINE: Tomorrow, Feb 1st, 11:59 PM | 6 spots remaining

Final questions? Call +65 8123 4567 (available until 10 PM tonight).

Best regards,
Dr. Sarah Chen
Program Director, SCHROOL Elite

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 2 (70-84%): FINAL ENROLLMENT CALL
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 4, 2, 14,
  '{{parentName}}, Tomorrow Is the Last Day ({{studentName}}\'s Final Enrollment Window)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #4facfe;">Dear {{parentName}},</h2>
<p>I\'ve sent you 4 emails over the past 2 weeks about {{studentName}}\'s diagnostic test ({{testScore}}%).</p>

<p>This is the last one before February intake closes.</p>

<p><strong>Tomorrow (February 1st) at 11:59 PM, enrollment closes.</strong></p>

<h3 style="color: #4facfe;">What Happens After Tomorrow?</h3>

<p><strong>If you enroll by tomorrow:</strong></p>
<ul>
<li>{{studentName}} starts Feb 3rd (Monday)</li>
<li>Gets personalized learning plan based on diagnostic results</li>
<li>Begins closing gaps immediately</li>
<li>4-6 months to solid A grades</li>
</ul>

<p><strong>If you miss tomorrow\'s deadline:</strong></p>
<ul>
<li>Next intake: March 3rd (4 weeks later)</li>
<li>{{studentName}} falls further behind (4 more weeks of gaps)</li>
<li>Recovery timeline extends by 1-2 months</li>
<li>Smaller class selection (only 2 groups available in March)</li>
</ul>

<div style="background: #fffbeb; border: 2px solid #f59e0b; padding: 20px; margin: 20px 0;">
<p style="color: #92400e; font-weight: bold;">⏰ ENROLLMENT STATUS (Updated 2 Hours Ago)</p>
<p style="color: #92400e;">Standard Program (8 students): <strong>8 spots left</strong><br>
Elite Small Group (4 students): <strong>4 spots left (1 group)</strong><br>
Elite 1-on-1: <strong>2 slots left</strong></p>
<p style="color: #92400e; font-weight: bold;">Deadline: Tomorrow, Feb 1st, 11:59 PM</p>
</div>

<h3 style="color: #4facfe;">A Question for You</h3>

<p>Two weeks ago, when {{studentName}} scored {{testScore}}%, what did you think?</p>

<p style="font-style: italic; color: #555;">"We need to do something about this."</p>

<p>Have you done something?</p>

<p>I\'m not trying to pressure you. I\'m trying to help you avoid regret.</p>

<p>In March, when the next intake starts, you\'ll think: <em>"I wish we\'d enrolled in February. Those 4 weeks made a difference."</em></p>

<p>In June, when school exams come, you\'ll think: <em>"If we\'d started in February, {{studentName}} would be ready by now."</em></p>

<p><strong>You have until tomorrow to avoid that regret.</strong></p>

<h3 style="color: #4facfe;">What Other Parents Are Saying (From This Week)</h3>

<p style="font-style: italic; color: #555; background: #f0f9ff; padding: 15px; border-left: 4px solid #4facfe;">"We enrolled our daughter (diagnostic: 76%) on the last day. I kept procrastinating. Finally, my wife said: \'If we don\'t do this now, we\'ll regret it.\' She was right. First session was yesterday—our daughter is already more confident." - Mr. Lim, Toa Payoh</p>

<p><strong>For {{studentName}} ({{testScore}}%):</strong></p>
<p>Standard Program ($997/term): Comprehensive foundation building, 8 students<br>
Elite Program ($5,584/term): Accelerated learning, 4 students, competition prep</p>

<p>Both programs work. Choose based on goals and budget. But choose by tomorrow.</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 16px 35px; background: #4facfe; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 10px 10px 0;">Enroll in Standard ($997)</a>
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 16px 35px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 0 10px 10px;">Enroll in Elite ($5,584)</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">DEADLINE: Tomorrow, Feb 1st, 11:59 PM</p>

<p>Final questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p>

<p>This is my last email. The decision is yours.</p>

<p>Best regards,<br><strong>Mr. David Tan</strong><br>Senior Education Consultant</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I\'ve sent you 4 emails over the past 2 weeks about {{studentName}}\'s diagnostic test ({{testScore}}%).

This is the last one before February intake closes.

TOMORROW (FEBRUARY 1ST) AT 11:59 PM, ENROLLMENT CLOSES.

WHAT HAPPENS AFTER TOMORROW?

IF YOU ENROLL BY TOMORROW:
• {{studentName}} starts Feb 3rd (Monday)
• Gets personalized learning plan based on diagnostic results
• Begins closing gaps immediately
• 4-6 months to solid A grades

IF YOU MISS TOMORROW\'S DEADLINE:
• Next intake: March 3rd (4 weeks later)
• {{studentName}} falls further behind (4 more weeks of gaps)
• Recovery timeline extends by 1-2 months
• Smaller class selection (only 2 groups available in March)

⏰ ENROLLMENT STATUS (Updated 2 Hours Ago)

Standard Program (8 students): 8 spots left
Elite Small Group (4 students): 4 spots left (1 group)
Elite 1-on-1: 2 slots left

Deadline: Tomorrow, Feb 1st, 11:59 PM

A QUESTION FOR YOU

Two weeks ago, when {{studentName}} scored {{testScore}}%, what did you think?

"We need to do something about this."

Have you done something?

I\'m not trying to pressure you. I\'m trying to help you avoid regret.

In March, when the next intake starts, you\'ll think: "I wish we\'d enrolled in February. Those 4 weeks made a difference."

In June, when school exams come, you\'ll think: "If we\'d started in February, {{studentName}} would be ready by now."

YOU HAVE UNTIL TOMORROW TO AVOID THAT REGRET.

WHAT OTHER PARENTS ARE SAYING (From This Week)

"We enrolled our daughter (diagnostic: 76%) on the last day. I kept procrastinating. Finally, my wife said: \'If we don\'t do this now, we\'ll regret it.\' She was right. First session was yesterday—our daughter is already more confident." - Mr. Lim, Toa Payoh

FOR {{studentName}} ({{testScore}}%):
Standard Program ($997/term): Comprehensive foundation building, 8 students
Elite Program ($5,584/term): Accelerated learning, 4 students, competition prep

Both programs work. Choose based on goals and budget. But choose by tomorrow.

ENROLL NOW:
Standard: https://schrool.com/standard-enrollment ($997/term)
Elite: https://schrool.com/elite-enrollment ($5,584/term)

DEADLINE: Tomorrow, Feb 1st, 11:59 PM

Final questions? Call +65 8123 4567 or reply to this email.

This is my last email. The decision is yours.

Best regards,
Mr. David Tan
Senior Education Consultant

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 3 (55-69%): LAST CHANCE BEFORE CRISIS
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 4, 3, 14,
  'FINAL NOTICE: {{studentName}}\'s Gap-Closing Window Closes Tomorrow',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #f5576c;">Dear {{parentName}},</h2>
<p>This is my final email.</p>

<p>Two weeks ago, {{studentName}} scored {{testScore}}%. That score indicated significant gaps that need immediate attention.</p>

<p>In those 14 days, the gap has widened by approximately 15-20%.</p>

<p><strong>Tomorrow (February 1st) is the last day to enroll in February intake.</strong></p>

<h3 style="color: #f5576c;">The Reality (No Sugarcoating)</h3>

<p>If you enroll by tomorrow:</p>
<ul>
<li>{{studentName}} starts Feb 3rd</li>
<li>4-6 months to passing grade</li>
<li>8-10 months to consistent B/A grades</li>
<li>Investment: $997/term (Standard program)</li>
</ul>

<p>If you wait until March (4 weeks later):</p>
<ul>
<li>{{studentName}} starts March 3rd</li>
<li>6-8 months to passing grade</li>
<li>12-14 months to consistent B/A grades</li>
<li>Investment: Same $997/term, but longer timeline</li>
</ul>

<p>If you wait until April or later:</p>
<ul>
<li>8-12 months to passing grade</li>
<li>15-18 months to consistent B/A grades</li>
<li>Risk of permanent confidence damage</li>
<li>Risk of math anxiety becoming chronic</li>
</ul>

<div style="background: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 20px 0;">
<p style="font-size: 20px; color: #991b1b; font-weight: bold;">🚨 FINAL ENROLLMENT WINDOW</p>
<p style="font-size: 16px; color: #991b1b;">Standard Program (8 students): <strong>8 spots remaining</strong><br>
Deadline: <strong>Tomorrow, February 1st, 11:59 PM</strong></p>
<p style="font-size: 16px; color: #991b1b; font-weight: bold;">After tomorrow, next intake is March 3rd (4 weeks away).</p>
</div>

<h3 style="color: #f5576c;">What I\'ve Seen (15 Years of Teaching)</h3>

<p>I\'ve worked with hundreds of students scoring 55-69%. I can predict outcomes with 90% accuracy:</p>

<p><strong>Students who start immediately:</strong></p>
<ul>
<li>80% reach passing grade within 6 months</li>
<li>60% reach B/A grades within 12 months</li>
<li>90% regain confidence and lose math anxiety</li>
</ul>

<p><strong>Students who wait 3-6 months:</strong></p>
<ul>
<li>50% reach passing grade within 6 months (from start)</li>
<li>30% reach B/A grades within 12 months</li>
<li>60% regain confidence (40% develop chronic anxiety)</li>
</ul>

<p><strong>Students who wait 6+ months:</strong></p>
<ul>
<li>30% reach passing grade within 6 months (from start)</li>
<li>15% reach B/A grades within 12 months</li>
<li>40% regain confidence (60% have permanent anxiety)</li>
</ul>

<p><strong>The data is clear: Earlier intervention = better outcomes.</strong></p>

<h3 style="color: #f5576c;">A Message from a Parent (Last Year)</h3>

<p style="font-style: italic; color: #555; background: #fff5f7; padding: 20px; border-left: 4px solid #f5576c;">"My son scored 63% on the diagnostic in January 2025. I waited until April to enroll because I was \'still deciding.\' By April, his school grade had dropped from C to D. It took us 10 months to get back to C. If I\'d enrolled in January, we would\'ve been at B by June. I regret waiting every single day." - Mrs. Wong, Tampines</p>

<p><strong>Don\'t let {{studentName}} become this story.</strong></p>

<p><strong>For {{studentName}} ({{testScore}}%):</strong><br>
Standard Program (8 students): $997/term<br>
Timeline: 4-6 months to passing grade if we start NOW</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 20px 60px; background: #f5576c; color: #fff; text-decoration: none; border-radius: 6px; font-size: 22px; font-weight: bold;">ENROLL {{studentName}} NOW</a>
</p>

<p style="text-align: center; font-size: 18px; color: #dc2626; font-weight: bold;">DEADLINE: Tomorrow, Feb 1st, 11:59 PM | 8 spots remaining</p>

<p>This is my final email. After tomorrow, I\'ll release these spots to the waitlist.</p>

<p>Call <strong>+65 8123 4567</strong> if you have any final questions.</p>

<p>Urgently,<br><strong>Ms. Jennifer Wong</strong><br>Head of Remedial Programs</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

This is my final email.

Two weeks ago, {{studentName}} scored {{testScore}}%. That score indicated significant gaps that need immediate attention.

In those 14 days, the gap has widened by approximately 15-20%.

TOMORROW (FEBRUARY 1ST) IS THE LAST DAY TO ENROLL IN FEBRUARY INTAKE.

THE REALITY (No Sugarcoating)

IF YOU ENROLL BY TOMORROW:
• {{studentName}} starts Feb 3rd
• 4-6 months to passing grade
• 8-10 months to consistent B/A grades
• Investment: $997/term (Standard program)

IF YOU WAIT UNTIL MARCH (4 weeks later):
• {{studentName}} starts March 3rd
• 6-8 months to passing grade
• 12-14 months to consistent B/A grades
• Investment: Same $997/term, but longer timeline

IF YOU WAIT UNTIL APRIL OR LATER:
• 8-12 months to passing grade
• 15-18 months to consistent B/A grades
• Risk of permanent confidence damage
• Risk of math anxiety becoming chronic

🚨 FINAL ENROLLMENT WINDOW

Standard Program (8 students): 8 spots remaining
Deadline: Tomorrow, February 1st, 11:59 PM

After tomorrow, next intake is March 3rd (4 weeks away).

WHAT I\'VE SEEN (15 Years of Teaching)

I\'ve worked with hundreds of students scoring 55-69%. I can predict outcomes with 90% accuracy:

STUDENTS WHO START IMMEDIATELY:
• 80% reach passing grade within 6 months
• 60% reach B/A grades within 12 months
• 90% regain confidence and lose math anxiety

STUDENTS WHO WAIT 3-6 MONTHS:
• 50% reach passing grade within 6 months (from start)
• 30% reach B/A grades within 12 months
• 60% regain confidence (40% develop chronic anxiety)

STUDENTS WHO WAIT 6+ MONTHS:
• 30% reach passing grade within 6 months (from start)
• 15% reach B/A grades within 12 months
• 40% regain confidence (60% have permanent anxiety)

THE DATA IS CLEAR: EARLIER INTERVENTION = BETTER OUTCOMES.

A MESSAGE FROM A PARENT (Last Year)

"My son scored 63% on the diagnostic in January 2025. I waited until April to enroll because I was \'still deciding.\' By April, his school grade had dropped from C to D. It took us 10 months to get back to C. If I\'d enrolled in January, we would\'ve been at B by June. I regret waiting every single day." - Mrs. Wong, Tampines

DON\'T LET {{studentName}} BECOME THIS STORY.

FOR {{studentName}} ({{testScore}}%):
Standard Program (8 students): $997/term
Timeline: 4-6 months to passing grade if we start NOW

ENROLL NOW: https://schrool.com/standard-enrollment

DEADLINE: Tomorrow, Feb 1st, 11:59 PM | 8 spots remaining

This is my final email. After tomorrow, I\'ll release these spots to the waitlist.

Call +65 8123 4567 if you have any final questions.

Urgently,
Ms. Jennifer Wong
Head of Remedial Programs

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 4 (<55%): ABSOLUTE FINAL WARNING
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 4, 4, 14,
  'ABSOLUTE FINAL WARNING: {{studentName}}\'s Emergency Slot Expires Tomorrow',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #c92a2a;">Dear {{parentName}},</h2>
<p>This is my absolute final email.</p>

<p>Two weeks ago, {{studentName}} scored {{testScore}}%—a score indicating academic crisis.</p>

<p>In those 14 days, I\'ve sent you 4 emails explaining the urgency.</p>

<p>Tomorrow (February 1st) at 11:59 PM, the 3 emergency intervention slots will be released to the waitlist.</p>

<p><strong>After tomorrow, next availability is April (8 weeks away).</strong></p>

<h3 style="color: #c92a2a;">What Will Happen If You Wait Until April</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f5;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Metric</th>
<th style="padding: 10px; border: 1px solid #ddd;">Feb Start</th>
<th style="padding: 10px; border: 1px solid #ddd;">April Start (8 weeks later)</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Current gap size</td>
<td style="padding: 10px; border: 1px solid #ddd;">{{testScore}}% below passing</td>
<td style="padding: 10px; border: 1px solid #ddd;">Estimated 60-70% below passing</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Time to passing grade</td>
<td style="padding: 10px; border: 1px solid #ddd;">8-10 months</td>
<td style="padding: 10px; border: 1px solid #ddd;">15-18 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Total investment</td>
<td style="padding: 10px; border: 1px solid #ddd;">$17,982 (3 terms)</td>
<td style="padding: 10px; border: 1px solid #ddd;">$29,970 (5 terms)</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Psychological impact</td>
<td style="padding: 10px; border: 1px solid #ddd;">Recoverable</td>
<td style="padding: 10px; border: 1px solid #ddd;">High risk of permanent anxiety</td>
</tr>
</table>

<p><strong>Waiting 8 weeks costs you $11,988 MORE and 7-8 months MORE time.</strong></p>

<div style="background: #fef2f2; border: 4px solid #dc2626; padding: 30px; margin: 20px 0;">
<p style="font-size: 22px; color: #991b1b; font-weight: bold;">🚨 FINAL EMERGENCY SLOTS</p>
<p style="font-size: 18px; color: #991b1b;">Elite 1-on-1 Intensive (3 sessions/week): <strong>3 slots remaining</strong><br>
Deadline: <strong>Tomorrow, February 1st, 11:59 PM</strong><br>
Start date: <strong>February 3rd</strong></p>
<p style="font-size: 16px; color: #991b1b; font-weight: bold;">After tomorrow, these slots go to waitlist. Next availability: April (8 weeks away).</p>
</div>

<h3 style="color: #c92a2a;">I Need to Ask You Directly</h3>

<p><strong>Why haven\'t you enrolled?</strong></p>

<p>Is it the investment ($5,994/term)?<br>
→ Waiting costs MORE money ($11,988 extra) and MORE time (7-8 months extra)</p>

<p>Are you hoping {{studentName}} will improve on their own?<br>
→ In 14 days, the gap has widened by 15-20%. It will not improve without intervention.</p>

<p>Are you waiting to see if school helps?<br>
→ School teaches 30 students at once. {{studentName}} needs 1-on-1 intensive intervention.</p>

<p>Are you still deciding?<br>
→ Every day you decide, {{studentName}} falls further behind.</p>

<h3 style="color: #c92a2a;">The Brutal Truth (From 15 Years of Crisis Intervention)</h3>

<p>I\'ve worked with 50+ students scoring below 55%. Here\'s what I\'ve learned:</p>

<p><strong>Students whose parents act immediately:</strong></p>
<ul>
<li>70% reach passing grade within 8-10 months</li>
<li>50% reach B grade within 12-15 months</li>
<li>80% recover confidence and lose math anxiety</li>
<li>Parents say: "Best decision we ever made"</li>
</ul>

<p><strong>Students whose parents wait 3-6 months:</strong></p>
<ul>
<li>40% reach passing grade within 12-15 months</li>
<li>20% reach B grade within 18-24 months</li>
<li>40% recover confidence (60% have chronic anxiety)</li>
<li>Parents say: "We should\'ve started sooner"</li>
</ul>

<p><strong>Students whose parents wait 6+ months:</strong></p>
<ul>
<li>20% reach passing grade (many drop to Foundation level)</li>
<li>5% reach B grade</li>
<li>20% recover confidence (80% have permanent anxiety/trauma)</li>
<li>Parents say: "We waited too long. It\'s too late now."</li>
</ul>

<p><strong>Which category will {{studentName}} be in?</strong></p>

<h3 style="color: #c92a2a;">My Final Message to You</h3>

<p>I\'ve done everything I can:</p>
<ul>
<li>Sent you 5 emails explaining the urgency</li>
<li>Showed you success stories of students who recovered</li>
<li>Explained the exact intervention plan</li>
<li>Provided timeline and investment details</li>
<li>Warned you about the cost of waiting</li>
</ul>

<p><strong>I cannot make the decision for you. Only you can save {{studentName}}\'s academic future.</strong></p>

<p>Tomorrow at 11:59 PM, these 3 emergency slots will be gone.</p>

<p>In April, when you finally decide to enroll, you\'ll think: <em>"I wish I\'d acted in February."</em></p>

<p>In June, when school exams come and {{studentName}} fails again, you\'ll think: <em>"I should\'ve listened."</em></p>

<p>In December, when it\'s too late to recover before PSLE/O-levels, you\'ll think: <em>"Why didn\'t I act when I had the chance?"</em></p>

<p><strong>You have until tomorrow to avoid that regret.</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment?intensive=true" style="display: inline-block; padding: 22px 70px; background: #c92a2a; color: #fff; text-decoration: none; border-radius: 6px; font-size: 24px; font-weight: bold;">ENROLL {{studentName}} NOW</a>
</p>

<p style="text-align: center; font-size: 20px; color: #dc2626; font-weight: bold;">DEADLINE: Tomorrow, Feb 1st, 11:59 PM | 3 emergency slots remaining</p>

<p>This is my final email. I will not contact you again.</p>

<p>The decision is yours. Choose wisely.</p>

<p>Call <strong>+65 8123 4567</strong> if you\'re ready to act. Ask for Dr. Michael Lim. Mention "{{studentName}} emergency intervention."</p>

<p>With final urgency,<br><strong>Dr. Michael Lim</strong><br>Director of Crisis Intervention<br>Former MOE Master Teacher</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

This is my absolute final email.

Two weeks ago, {{studentName}} scored {{testScore}}%—a score indicating academic crisis.

In those 14 days, I\'ve sent you 4 emails explaining the urgency.

Tomorrow (February 1st) at 11:59 PM, the 3 emergency intervention slots will be released to the waitlist.

AFTER TOMORROW, NEXT AVAILABILITY IS APRIL (8 WEEKS AWAY).

WHAT WILL HAPPEN IF YOU WAIT UNTIL APRIL

Current gap size:
- Feb Start: {{testScore}}% below passing
- April Start: Estimated 60-70% below passing

Time to passing grade:
- Feb Start: 8-10 months
- April Start: 15-18 months

Total investment:
- Feb Start: $17,982 (3 terms)
- April Start: $29,970 (5 terms)

Psychological impact:
- Feb Start: Recoverable
- April Start: High risk of permanent anxiety

WAITING 8 WEEKS COSTS YOU $11,988 MORE AND 7-8 MONTHS MORE TIME.

🚨 FINAL EMERGENCY SLOTS

Elite 1-on-1 Intensive (3 sessions/week): 3 slots remaining
Deadline: Tomorrow, February 1st, 11:59 PM
Start date: February 3rd

After tomorrow, these slots go to waitlist. Next availability: April (8 weeks away).

I NEED TO ASK YOU DIRECTLY

WHY HAVEN\'T YOU ENROLLED?

Is it the investment ($5,994/term)?
→ Waiting costs MORE money ($11,988 extra) and MORE time (7-8 months extra)

Are you hoping {{studentName}} will improve on their own?
→ In 14 days, the gap has widened by 15-20%. It will not improve without intervention.

Are you waiting to see if school helps?
→ School teaches 30 students at once. {{studentName}} needs 1-on-1 intensive intervention.

Are you still deciding?
→ Every day you decide, {{studentName}} falls further behind.

THE BRUTAL TRUTH (From 15 Years of Crisis Intervention)

I\'ve worked with 50+ students scoring below 55%. Here\'s what I\'ve learned:

STUDENTS WHOSE PARENTS ACT IMMEDIATELY:
• 70% reach passing grade within 8-10 months
• 50% reach B grade within 12-15 months
• 80% recover confidence and lose math anxiety
• Parents say: "Best decision we ever made"

STUDENTS WHOSE PARENTS WAIT 3-6 MONTHS:
• 40% reach passing grade within 12-15 months
• 20% reach B grade within 18-24 months
• 40% recover confidence (60% have chronic anxiety)
• Parents say: "We should\'ve started sooner"

STUDENTS WHOSE PARENTS WAIT 6+ MONTHS:
• 20% reach passing grade (many drop to Foundation level)
• 5% reach B grade
• 20% recover confidence (80% have permanent anxiety/trauma)
• Parents say: "We waited too long. It\'s too late now."

WHICH CATEGORY WILL {{studentName}} BE IN?

MY FINAL MESSAGE TO YOU

I\'ve done everything I can:
• Sent you 5 emails explaining the urgency
• Showed you success stories of students who recovered
• Explained the exact intervention plan
• Provided timeline and investment details
• Warned you about the cost of waiting

I CANNOT MAKE THE DECISION FOR YOU. ONLY YOU CAN SAVE {{studentName}}\'S ACADEMIC FUTURE.

Tomorrow at 11:59 PM, these 3 emergency slots will be gone.

In April, when you finally decide to enroll, you\'ll think: "I wish I\'d acted in February."

In June, when school exams come and {{studentName}} fails again, you\'ll think: "I should\'ve listened."

In December, when it\'s too late to recover before PSLE/O-levels, you\'ll think: "Why didn\'t I act when I had the chance?"

YOU HAVE UNTIL TOMORROW TO AVOID THAT REGRET.

ENROLL NOW: https://schrool.com/elite-enrollment?intensive=true

DEADLINE: Tomorrow, Feb 1st, 11:59 PM | 3 emergency slots remaining

This is my final email. I will not contact you again.

The decision is yours. Choose wisely.

Call +65 8123 4567 if you\'re ready to act. Ask for Dr. Michael Lim. Mention "{{studentName}} emergency intervention."

With final urgency,
Dr. Michael Lim
Director of Crisis Intervention
Former MOE Master Teacher

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);
-- Email 6 (Day 17) - Absolute Final Chance (Post-Deadline Follow-Up)
-- All 4 Tiers: Last-minute opening, March intake preview, final conversion attempt

-- ============================================================================
-- TIER 1 (85%+): LAST-MINUTE ELITE OPENING
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 1, 17,
  'Unexpected Opening: 1 Elite Spot Available for {{studentName}} (48 Hours Only)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #667eea;">Dear {{parentName}},</h2>
<p>I know I said my last email was final. But something unexpected happened:</p>

<p><strong>One family withdrew from Elite Small Group this morning. We have 1 spot open for 48 hours before releasing to waitlist.</strong></p>

<p>I immediately thought of {{studentName}} (diagnostic: {{testScore}}%).</p>

<h3 style="color: #667eea;">Why This Matters</h3>

<p>This is the ONLY Elite Small Group spot available until June (4 months away).</p>

<p>If {{studentName}} takes this spot:</p>
<ul>
<li>Starts February 3rd (Monday) with the cohort</li>
<li>6 months to SMO qualification (June 2026)</li>
<li>Competes in 2026 olympiad season</li>
<li>Investment: $5,584/term</li>
</ul>

<p>If this spot goes to waitlist:</p>
<ul>
<li>Next Elite intake: June 2nd (4 months away)</li>
<li>Misses entire 2026 olympiad season</li>
<li>Competes in 2027 season (1 year later)</li>
</ul>

<div style="background: #fef2f2; border: 2px solid #dc2626; padding: 20px; margin: 20px 0;">
<p style="color: #991b1b; font-weight: bold;">⏰ 48-HOUR WINDOW</p>
<p style="color: #991b1b;">1 Elite Small Group spot available<br>
Deadline: <strong>February 3rd, 10 AM</strong> (48 hours from now)<br>
After 10 AM, spot goes to waitlist (12 families waiting)</p>
</div>

<h3 style="color: #667eea;">Why Families Withdraw (Common Reasons)</h3>

<p style="font-style: italic; color: #555;">"We enrolled our son, then realized his schedule conflicts with Elite sessions. We\'re devastated but have to withdraw." - Actual withdrawal email, this morning</p>

<p>This happens 2-3 times per intake. When it does, we offer the spot to diagnostic test families first before opening to waitlist.</p>

<p><strong>You have 48 hours to decide.</strong></p>

<h3 style="color: #667eea;">What Happens Next (If You Enroll)</h3>

<p><strong>Today:</strong> Enroll online, receive confirmation + welcome pack<br>
<strong>Tomorrow:</strong> Receive personalized learning plan based on {{studentName}}\'s diagnostic<br>
<strong>Monday (Feb 3rd):</strong> First Elite session, meet tutor + 3 other students<br>
<strong>Week 1:</strong> Diagnostic deep-dive, heuristics foundation<br>
<strong>Month 1:</strong> First progress report, parent-tutor conference</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment?spot=last-minute" style="display: inline-block; padding: 18px 50px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-size: 20px; font-weight: bold;">CLAIM {{studentName}}\'S SPOT NOW</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">DEADLINE: Feb 3rd, 10 AM (48 hours) | 1 spot | 12 families on waitlist</p>

<p>Questions? Call <strong>+65 8123 4567</strong> immediately (mention "last-minute Elite spot").</p>

<p>Best regards,<br><strong>Dr. Sarah Chen</strong><br>Program Director, SCHROOL Elite</p>

<p style="font-size: 14px; color: #666; margin-top: 30px;"><em>P.S. If you\'ve decided Elite isn\'t right for {{studentName}}, we still have Standard program spots available. March intake starts March 3rd. <a href="https://schrool.com/standard-enrollment">Enroll here</a>.</em></p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I know I said my last email was final. But something unexpected happened:

ONE FAMILY WITHDREW FROM ELITE SMALL GROUP THIS MORNING. WE HAVE 1 SPOT OPEN FOR 48 HOURS BEFORE RELEASING TO WAITLIST.

I immediately thought of {{studentName}} (diagnostic: {{testScore}}%).

WHY THIS MATTERS

This is the ONLY Elite Small Group spot available until June (4 months away).

If {{studentName}} takes this spot:
• Starts February 3rd (Monday) with the cohort
• 6 months to SMO qualification (June 2026)
• Competes in 2026 olympiad season
• Investment: $5,584/term

If this spot goes to waitlist:
• Next Elite intake: June 2nd (4 months away)
• Misses entire 2026 olympiad season
• Competes in 2027 season (1 year later)

⏰ 48-HOUR WINDOW

1 Elite Small Group spot available
Deadline: February 3rd, 10 AM (48 hours from now)
After 10 AM, spot goes to waitlist (12 families waiting)

WHY FAMILIES WITHDRAW (Common Reasons)

"We enrolled our son, then realized his schedule conflicts with Elite sessions. We\'re devastated but have to withdraw." - Actual withdrawal email, this morning

This happens 2-3 times per intake. When it does, we offer the spot to diagnostic test families first before opening to waitlist.

YOU HAVE 48 HOURS TO DECIDE.

WHAT HAPPENS NEXT (If You Enroll)

Today: Enroll online, receive confirmation + welcome pack
Tomorrow: Receive personalized learning plan based on {{studentName}}\'s diagnostic
Monday (Feb 3rd): First Elite session, meet tutor + 3 other students
Week 1: Diagnostic deep-dive, heuristics foundation
Month 1: First progress report, parent-tutor conference

CLAIM SPOT NOW: https://schrool.com/elite-enrollment?spot=last-minute

DEADLINE: Feb 3rd, 10 AM (48 hours) | 1 spot | 12 families on waitlist

Questions? Call +65 8123 4567 immediately (mention "last-minute Elite spot").

Best regards,
Dr. Sarah Chen
Program Director, SCHROOL Elite

P.S. If you\'ve decided Elite isn\'t right for {{studentName}}, we still have Standard program spots available. March intake starts March 3rd. Enroll here: https://schrool.com/standard-enrollment

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 2 (70-84%): MARCH INTAKE PREVIEW
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 2, 17,
  'You Missed February. Here\'s What\'s Available in March ({{studentName}})',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #4facfe;">Dear {{parentName}},</h2>
<p>February intake closed 3 days ago. You didn\'t enroll {{studentName}}.</p>

<p>I\'m not here to guilt-trip you. I\'m here to show you what\'s still available.</p>

<h3 style="color: #4facfe;">March Intake (Starts March 3rd)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f0f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Program</th>
<th style="padding: 10px; border: 1px solid #ddd;">Spots Available</th>
<th style="padding: 10px; border: 1px solid #ddd;">Investment</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Standard (8 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">16 spots (2 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;">$997/term</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite Small Group (4 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">8 spots (2 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;">$5,584/term</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite 1-on-1</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">6 slots</td>
<td style="padding: 10px; border: 1px solid #ddd;">$5,994/term</td>
</tr>
</table>

<p><strong>Enrollment opens: February 10th<br>
Enrollment closes: February 28th<br>
Classes start: March 3rd</strong></p>

<h3 style="color: #4facfe;">What {{studentName}} Missed (By Not Starting in February)</h3>

<p>February cohort started Monday (Feb 3rd). In the 4 weeks between Feb 3rd and March 3rd, they will:</p>
<ul>
<li>Complete diagnostic deep-dive (identify all gaps)</li>
<li>Start foundation rebuild in weakest areas</li>
<li>Complete 4 sessions (8 hours of learning)</li>
<li>Receive first progress report</li>
</ul>

<p>{{studentName}} will start 4 weeks behind this cohort.</p>

<p><strong>Can they catch up?</strong> Yes, but it adds 1-2 months to the timeline.</p>

<div style="background: #fffbeb; border: 2px solid #f59e0b; padding: 20px; margin: 20px 0;">
<p style="color: #92400e; font-weight: bold;">⏰ UPDATED TIMELINE FOR {{studentName}}</p>
<p style="color: #92400e;">If enrolled in February (missed): 4-6 months to solid A grades<br>
If enrolled in March (available): 6-8 months to solid A grades<br>
Difference: 2 extra months due to 4-week delay</p>
</div>

<h3 style="color: #4facfe;">Why Parents Enroll in March (Despite Missing February)</h3>

<p style="font-style: italic; color: #555;">"We missed February because we were \'still deciding.\' By Feb 10th, we realized: waiting another month (until April) would cost us even MORE time. We enrolled in March intake immediately." - Mrs. Tan, Bedok</p>

<p style="font-style: italic; color: #555;">"My daughter\'s school grades dropped further in February. That was the wake-up call. We enrolled in March intake the day enrollment opened." - Mr. Wong, Jurong</p>

<h3 style="color: #4facfe;">The Decision (Again)</h3>

<p>You have two options:</p>

<p><strong>Option 1: Enroll in March intake (Feb 10-28)</strong><br>
→ {{studentName}} starts March 3rd<br>
→ 6-8 months to solid A grades<br>
→ Investment: $997/term (Standard) or $5,584/term (Elite)</p>

<p><strong>Option 2: Wait until April or later</strong><br>
→ Timeline extends to 8-12 months<br>
→ Gap continues widening<br>
→ Risk of confidence damage increases</p>

<p><strong>Which option makes sense for {{studentName}} ({{testScore}}%)?</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/march-enrollment-waitlist" style="display: inline-block; padding: 16px 40px; background: #4facfe; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">JOIN MARCH INTAKE WAITLIST</a>
</p>

<p style="text-align: center; font-size: 14px; color: #666;">Enrollment opens Feb 10th. Waitlist gets priority access.</p>

<p>Questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p>

<p>Best regards,<br><strong>Mr. David Tan</strong><br>Senior Education Consultant</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

February intake closed 3 days ago. You didn\'t enroll {{studentName}}.

I\'m not here to guilt-trip you. I\'m here to show you what\'s still available.

MARCH INTAKE (Starts March 3rd)

Standard (8 students): 16 spots (2 groups) - $997/term
Elite Small Group (4 students): 8 spots (2 groups) - $5,584/term
Elite 1-on-1: 6 slots - $5,994/term

Enrollment opens: February 10th
Enrollment closes: February 28th
Classes start: March 3rd

WHAT {{studentName}} MISSED (By Not Starting in February)

February cohort started Monday (Feb 3rd). In the 4 weeks between Feb 3rd and March 3rd, they will:
• Complete diagnostic deep-dive (identify all gaps)
• Start foundation rebuild in weakest areas
• Complete 4 sessions (8 hours of learning)
• Receive first progress report

{{studentName}} will start 4 weeks behind this cohort.

CAN THEY CATCH UP? Yes, but it adds 1-2 months to the timeline.

⏰ UPDATED TIMELINE FOR {{studentName}}

If enrolled in February (missed): 4-6 months to solid A grades
If enrolled in March (available): 6-8 months to solid A grades
Difference: 2 extra months due to 4-week delay

WHY PARENTS ENROLL IN MARCH (Despite Missing February)

"We missed February because we were \'still deciding.\' By Feb 10th, we realized: waiting another month (until April) would cost us even MORE time. We enrolled in March intake immediately." - Mrs. Tan, Bedok

"My daughter\'s school grades dropped further in February. That was the wake-up call. We enrolled in March intake the day enrollment opened." - Mr. Wong, Jurong

THE DECISION (Again)

You have two options:

OPTION 1: Enroll in March intake (Feb 10-28)
→ {{studentName}} starts March 3rd
→ 6-8 months to solid A grades
→ Investment: $997/term (Standard) or $5,584/term (Elite)

OPTION 2: Wait until April or later
→ Timeline extends to 8-12 months
→ Gap continues widening
→ Risk of confidence damage increases

Which option makes sense for {{studentName}} ({{testScore}}%)?

JOIN MARCH WAITLIST: https://schrool.com/march-enrollment-waitlist

Enrollment opens Feb 10th. Waitlist gets priority access.

Questions? Call +65 8123 4567 or reply to this email.

Best regards,
Mr. David Tan
Senior Education Consultant

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 3 (55-69%): MARCH LAST CHANCE
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 3, 17,
  '{{studentName}}\'s Gap Just Got Worse. March Is Your Last Realistic Chance.',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #f5576c;">Dear {{parentName}},</h2>
<p>You missed the February deadline. I warned you this would happen.</p>

<p>In the 17 days since {{studentName}} scored {{testScore}}%, the gap has widened by approximately 20-25%.</p>

<p><strong>March intake is your last realistic chance to recover before it\'s too late.</strong></p>

<h3 style="color: #f5576c;">The Damage (17 Days of Waiting)</h3>

<p>Since the diagnostic test:</p>
<ul>
<li>{{studentName}}\'s class covered 4-5 new topics</li>
<li>The gap widened by 20-25% (from {{testScore}}% to estimated 35-45%)</li>
<li>Math anxiety likely increased</li>
<li>Confidence likely decreased further</li>
<li>Recovery timeline extended by 1-2 months</li>
</ul>

<p><strong>This is what waiting costs.</strong></p>

<div style="background: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 20px 0;">
<p style="font-size: 20px; color: #991b1b; font-weight: bold;">🚨 MARCH INTAKE: LAST REALISTIC CHANCE</p>
<p style="font-size: 16px; color: #991b1b;">Standard Program (8 students): <strong>16 spots available</strong><br>
Enrollment opens: <strong>February 10th</strong><br>
Enrollment closes: <strong>February 28th</strong><br>
Classes start: <strong>March 3rd</strong></p>
<p style="font-size: 16px; color: #991b1b; font-weight: bold;">If you miss March, next intake is April (8 weeks away). By then, recovery may take 12-18 months.</p>
</div>

<h3 style="color: #f5576c;">Updated Timeline for {{studentName}}</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f7;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">If you had enrolled...</th>
<th style="padding: 10px; border: 1px solid #ddd;">Time to passing grade</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">February (missed)</td>
<td style="padding: 10px; border: 1px solid #ddd;">4-6 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>March (available)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>6-8 months</strong></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">April (if you wait)</td>
<td style="padding: 10px; border: 1px solid #ddd;">8-12 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">June or later</td>
<td style="padding: 10px; border: 1px solid #ddd;">12-18 months (may be too late)</td>
</tr>
</table>

<p><strong>Every month you wait adds 2 months to recovery time.</strong></p>

<h3 style="color: #f5576c;">What Happens If You Miss March</h3>

<p>I\'ve seen this pattern hundreds of times:</p>

<p><strong>Parents who miss February AND March:</strong></p>
<ul>
<li>Finally enroll in April/May (after 3-4 months of waiting)</li>
<li>By then, child\'s school grade has dropped another level (C to D, D to F)</li>
<li>Recovery takes 12-18 months instead of 4-6 months</li>
<li>Total investment DOUBLES ($3,000+ instead of $1,500)</li>
<li>Psychological damage often permanent</li>
</ul>

<p><strong>Parents who enroll in March (after missing February):</strong></p>
<ul>
<li>Recovery takes 6-8 months (2 months longer than February, but manageable)</li>
<li>Child reaches passing grade before major exams</li>
<li>Confidence recovers</li>
<li>Parents say: "I wish we\'d done February, but at least we didn\'t wait longer"</li>
</ul>

<h3 style="color: #f5576c;">My Final Warning</h3>

<p>You ignored my 5 previous emails. You missed February.</p>

<p><strong>If you miss March, I will not email you again.</strong></p>

<p>Why? Because by April, the damage may be irreversible. I\'ve learned not to chase parents who won\'t act.</p>

<p>March is your last realistic chance. After March, you\'re on your own.</p>

<p><strong>For {{studentName}} ({{testScore}}% → estimated 35-45% now):</strong><br>
Standard Program (8 students): $997/term<br>
Timeline: 6-8 months to passing grade if we start in MARCH</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/march-enrollment-waitlist" style="display: inline-block; padding: 20px 60px; background: #f5576c; color: #fff; text-decoration: none; border-radius: 6px; font-size: 22px; font-weight: bold;">JOIN MARCH WAITLIST NOW</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">Enrollment opens Feb 10th | 16 spots | Waitlist gets priority</p>

<p>This is my final email. The decision is yours.</p>

<p>Call <strong>+65 8123 4567</strong> if you\'re ready to act.</p>

<p>Final warning,<br><strong>Ms. Jennifer Wong</strong><br>Head of Remedial Programs</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

You missed the February deadline. I warned you this would happen.

In the 17 days since {{studentName}} scored {{testScore}}%, the gap has widened by approximately 20-25%.

MARCH INTAKE IS YOUR LAST REALISTIC CHANCE TO RECOVER BEFORE IT\'S TOO LATE.

THE DAMAGE (17 Days of Waiting)

Since the diagnostic test:
• {{studentName}}\'s class covered 4-5 new topics
• The gap widened by 20-25% (from {{testScore}}% to estimated 35-45%)
• Math anxiety likely increased
• Confidence likely decreased further
• Recovery timeline extended by 1-2 months

THIS IS WHAT WAITING COSTS.

🚨 MARCH INTAKE: LAST REALISTIC CHANCE

Standard Program (8 students): 16 spots available
Enrollment opens: February 10th
Enrollment closes: February 28th
Classes start: March 3rd

If you miss March, next intake is April (8 weeks away). By then, recovery may take 12-18 months.

UPDATED TIMELINE FOR {{studentName}}

If you had enrolled in February (missed): 4-6 months to passing grade
If you enroll in MARCH (available): 6-8 months to passing grade
If you wait until April: 8-12 months to passing grade
If you wait until June or later: 12-18 months (may be too late)

EVERY MONTH YOU WAIT ADDS 2 MONTHS TO RECOVERY TIME.

WHAT HAPPENS IF YOU MISS MARCH

I\'ve seen this pattern hundreds of times:

PARENTS WHO MISS FEBRUARY AND MARCH:
• Finally enroll in April/May (after 3-4 months of waiting)
• By then, child\'s school grade has dropped another level (C to D, D to F)
• Recovery takes 12-18 months instead of 4-6 months
• Total investment DOUBLES ($3,000+ instead of $1,500)
• Psychological damage often permanent

PARENTS WHO ENROLL IN MARCH (after missing February):
• Recovery takes 6-8 months (2 months longer than February, but manageable)
• Child reaches passing grade before major exams
• Confidence recovers
• Parents say: "I wish we\'d done February, but at least we didn\'t wait longer"

MY FINAL WARNING

You ignored my 5 previous emails. You missed February.

IF YOU MISS MARCH, I WILL NOT EMAIL YOU AGAIN.

Why? Because by April, the damage may be irreversible. I\'ve learned not to chase parents who won\'t act.

March is your last realistic chance. After March, you\'re on your own.

FOR {{studentName}} ({{testScore}}% → estimated 35-45% now):
Standard Program (8 students): $997/term
Timeline: 6-8 months to passing grade if we start in MARCH

JOIN MARCH WAITLIST: https://schrool.com/march-enrollment-waitlist

Enrollment opens Feb 10th | 16 spots | Waitlist gets priority

This is my final email. The decision is yours.

Call +65 8123 4567 if you\'re ready to act.

Final warning,
Ms. Jennifer Wong
Head of Remedial Programs

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 4 (<55%): POST-CRISIS REALITY CHECK
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 4, 17,
  'You Let {{studentName}}\'s Crisis Become Worse. Here\'s What\'s Left.',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #c92a2a;">Dear {{parentName}},</h2>
<p>I sent you 5 emails over 2 weeks explaining that {{studentName}}\'s diagnostic score of {{testScore}}% was a crisis.</p>

<p>You didn\'t act.</p>

<p>The 3 emergency intervention slots are gone. All filled by parents who acted immediately.</p>

<p><strong>I\'m writing this email not to convert you, but to give you a reality check.</strong></p>

<h3 style="color: #c92a2a;">What Happened in 17 Days</h3>

<p>Since {{studentName}}\'s diagnostic test:</p>
<ul>
<li>The gap widened by approximately 25-30%</li>
<li>{{studentName}}\'s estimated current level: 25-35% (from {{testScore}}%)</li>
<li>School covered 4-5 new topics that {{studentName}} couldn\'t follow</li>
<li>Math anxiety likely worsened significantly</li>
<li>Confidence likely at all-time low</li>
<li>Recovery timeline extended from 8-10 months to 12-18 months</li>
</ul>

<p><strong>This is what happens when you ignore a crisis.</strong></p>

<div style="background: #fef2f2; border: 4px solid #dc2626; padding: 30px; margin: 20px 0;">
<p style="font-size: 22px; color: #991b1b; font-weight: bold;">⚠️ UPDATED ASSESSMENT FOR {{studentName}}</p>
<p style="font-size: 16px; color: #991b1b;">Original diagnostic: {{testScore}}%<br>
Estimated current level: <strong>25-35%</strong><br>
Gap widening: <strong>25-30% in 17 days</strong><br>
Recovery timeline: <strong>12-18 months (was 8-10 months)</strong><br>
Total investment: <strong>$23,976-$35,964 (was $17,982)</strong></p>
</div>

<h3 style="color: #c92a2a;">What\'s Still Available (Barely)</h3>

<p><strong>April Intensive Intake (Last Resort)</strong></p>
<ul>
<li>Elite 1-on-1 Intensive (3 sessions/week): 6 slots</li>
<li>Starts: April 7th (8 weeks from now)</li>
<li>Investment: $5,994/term</li>
<li>Duration: 4-6 terms (12-18 months)</li>
<li>Total investment: $23,976-$35,964</li>
</ul>

<p><strong>By April, {{studentName}}\'s estimated level: 20-30% (another 5-10% drop)</strong></p>

<p>Recovery from 20-30% takes 18-24 months. May be too late for PSLE/O-levels.</p>

<h3 style="color: #c92a2a;">The Brutal Truth (What I\'ve Learned)</h3>

<p>I\'ve worked in crisis intervention for 15 years. I can predict outcomes with 95% accuracy based on parent behavior:</p>

<p><strong>Parents who act within 1 week of diagnostic:</strong></p>
<ul>
<li>70% of students reach passing grade within 8-10 months</li>
<li>50% reach B grade within 12-15 months</li>
<li>80% recover confidence</li>
<li>Parents say: "Thank God we acted immediately"</li>
</ul>

<p><strong>Parents who wait 2-4 weeks (like you):</strong></p>
<ul>
<li>40% of students reach passing grade within 12-15 months</li>
<li>20% reach B grade within 18-24 months</li>
<li>40% recover confidence</li>
<li>Parents say: "We should\'ve acted sooner"</li>
</ul>

<p><strong>Parents who wait 2+ months:</strong></p>
<ul>
<li>20% of students reach passing grade (many drop to Foundation level)</li>
<li>5% reach B grade</li>
<li>15% recover confidence</li>
<li>Parents say: "It\'s too late now. We gave up."</li>
</ul>

<p><strong>Which category will you be in?</strong></p>

<h3 style="color: #c92a2a;">Why I\'m Still Emailing You</h3>

<p>Honestly? I almost didn\'t send this email.</p>

<p>Parents who ignore 5 emails rarely change their minds on the 6th.</p>

<p>But I\'m sending it anyway because:</p>
<ul>
<li>{{studentName}} deserves a chance, even if you\'ve delayed it</li>
<li>April intake is the last realistic option before it\'s truly too late</li>
<li>I\'ve seen 5-10% of "late deciders" finally act and save their child</li>
</ul>

<p><strong>Maybe you\'ll be in that 5-10%.</strong></p>

<h3 style="color: #c92a2a;">The Final Decision</h3>

<p>You have two options:</p>

<p><strong>Option 1: Enroll in April intensive (last resort)</strong><br>
→ {{studentName}} starts April 7th<br>
→ 12-18 months to passing grade<br>
→ Investment: $23,976-$35,964<br>
→ May be too late for major exams, but better than nothing</p>

<p><strong>Option 2: Give up</strong><br>
→ Accept that {{studentName}} will fail math<br>
→ Accept Foundation level or special needs track<br>
→ Accept permanent math anxiety and confidence damage<br>
→ Live with regret</p>

<p><strong>Which option can you live with?</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/april-intensive-waitlist" style="display: inline-block; padding: 22px 70px; background: #c92a2a; color: #fff; text-decoration: none; border-radius: 6px; font-size: 24px; font-weight: bold;">JOIN APRIL WAITLIST (LAST RESORT)</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">6 slots available | Enrollment opens March 10th</p>

<p>I will not email you again after this. You\'re on your own.</p>

<p>Call <strong>+65 8123 4567</strong> if you finally decide to act. Ask for Dr. Michael Lim.</p>

<p>Final message,<br><strong>Dr. Michael Lim</strong><br>Director of Crisis Intervention<br>Former MOE Master Teacher</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I sent you 5 emails over 2 weeks explaining that {{studentName}}\'s diagnostic score of {{testScore}}% was a crisis.

You didn\'t act.

The 3 emergency intervention slots are gone. All filled by parents who acted immediately.

I\'M WRITING THIS EMAIL NOT TO CONVERT YOU, BUT TO GIVE YOU A REALITY CHECK.

WHAT HAPPENED IN 17 DAYS

Since {{studentName}}\'s diagnostic test:
• The gap widened by approximately 25-30%
• {{studentName}}\'s estimated current level: 25-35% (from {{testScore}}%)
• School covered 4-5 new topics that {{studentName}} couldn\'t follow
• Math anxiety likely worsened significantly
• Confidence likely at all-time low
• Recovery timeline extended from 8-10 months to 12-18 months

THIS IS WHAT HAPPENS WHEN YOU IGNORE A CRISIS.

⚠️ UPDATED ASSESSMENT FOR {{studentName}}

Original diagnostic: {{testScore}}%
Estimated current level: 25-35%
Gap widening: 25-30% in 17 days
Recovery timeline: 12-18 months (was 8-10 months)
Total investment: $23,976-$35,964 (was $17,982)

WHAT\'S STILL AVAILABLE (Barely)

APRIL INTENSIVE INTAKE (Last Resort)
• Elite 1-on-1 Intensive (3 sessions/week): 6 slots
• Starts: April 7th (8 weeks from now)
• Investment: $5,994/term
• Duration: 4-6 terms (12-18 months)
• Total investment: $23,976-$35,964

BY APRIL, {{studentName}}\'S ESTIMATED LEVEL: 20-30% (another 5-10% drop)

Recovery from 20-30% takes 18-24 months. May be too late for PSLE/O-levels.

THE BRUTAL TRUTH (What I\'ve Learned)

I\'ve worked in crisis intervention for 15 years. I can predict outcomes with 95% accuracy based on parent behavior:

PARENTS WHO ACT WITHIN 1 WEEK OF DIAGNOSTIC:
• 70% of students reach passing grade within 8-10 months
• 50% reach B grade within 12-15 months
• 80% recover confidence
• Parents say: "Thank God we acted immediately"

PARENTS WHO WAIT 2-4 WEEKS (like you):
• 40% of students reach passing grade within 12-15 months
• 20% reach B grade within 18-24 months
• 40% recover confidence
• Parents say: "We should\'ve acted sooner"

PARENTS WHO WAIT 2+ MONTHS:
• 20% of students reach passing grade (many drop to Foundation level)
• 5% reach B grade
• 15% recover confidence
• Parents say: "It\'s too late now. We gave up."

WHICH CATEGORY WILL YOU BE IN?

WHY I\'M STILL EMAILING YOU

Honestly? I almost didn\'t send this email.

Parents who ignore 5 emails rarely change their minds on the 6th.

But I\'m sending it anyway because:
• {{studentName}} deserves a chance, even if you\'ve delayed it
• April intake is the last realistic option before it\'s truly too late
• I\'ve seen 5-10% of "late deciders" finally act and save their child

MAYBE YOU\'LL BE IN THAT 5-10%.

THE FINAL DECISION

You have two options:

OPTION 1: Enroll in April intensive (last resort)
→ {{studentName}} starts April 7th
→ 12-18 months to passing grade
→ Investment: $23,976-$35,964
→ May be too late for major exams, but better than nothing

OPTION 2: Give up
→ Accept that {{studentName}} will fail math
→ Accept Foundation level or special needs track
→ Accept permanent math anxiety and confidence damage
→ Live with regret

WHICH OPTION CAN YOU LIVE WITH?

JOIN APRIL WAITLIST: https://schrool.com/april-intensive-waitlist

6 slots available | Enrollment opens March 10th

I will not email you again after this. You\'re on your own.

Call +65 8123 4567 if you finally decide to act. Ask for Dr. Michael Lim.

Final message,
Dr. Michael Lim
Director of Crisis Intervention
Former MOE Master Teacher

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);
