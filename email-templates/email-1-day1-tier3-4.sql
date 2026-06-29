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
