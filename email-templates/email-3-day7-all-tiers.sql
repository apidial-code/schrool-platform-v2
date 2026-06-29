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
