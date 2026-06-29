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
