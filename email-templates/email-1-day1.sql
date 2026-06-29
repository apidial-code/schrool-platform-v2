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
