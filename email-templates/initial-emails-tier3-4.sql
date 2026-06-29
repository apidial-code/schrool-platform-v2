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
