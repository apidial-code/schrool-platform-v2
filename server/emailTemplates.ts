/**
 * Email Templates for Student Onboarding & Engagement
 * 7-email sequence triggered on enrollment completion
 */

export interface EmailTemplate {
  sequenceOrder: number;
  delayDays: number;
  subject: string;
  bodyHtml: string;
  bodyText: string;
}

export const emailSequences: EmailTemplate[] = [
  // Email 1: Day 0 - Welcome & First Steps
  {
    sequenceOrder: 1,
    delayDays: 0,
    subject: "Welcome to SCHROOL, {{parentName}}! 🎓 {{studentName}}'s Learning Journey Begins",
    bodyHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; text-align: center; }
    .header h1 { margin: 0; font-size: 28px; }
    .content { background: #f9f9f9; padding: 30px; margin: 20px 0; border-radius: 8px; }
    .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; font-weight: bold; }
    .cta-button:hover { background: #764ba2; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    .highlight { color: #667eea; font-weight: bold; }
    ul { margin: 15px 0; padding-left: 20px; }
    li { margin: 8px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Welcome to SCHROOL! 🎓</h1>
      <p>{{studentName}}'s personalized learning journey starts now</p>
    </div>

    <div class="content">
      <p>Dear {{parentName}},</p>
      
      <p>Congratulations! {{studentName}} is now enrolled in the <span class="highlight">Year 5-9 Mathematics Excellence</span> program. We're thrilled to have you join our learning community.</p>

      <h2>What Happens Next?</h2>
      <ul>
        <li><strong>Access Your Dashboard:</strong> Log in to view {{studentName}}'s progress and learning materials</li>
        <li><strong>First Lesson Ready:</strong> {{studentName}} can start with our introductory lesson whenever ready</li>
        <li><strong>Live Sessions:</strong> Your first Zoom session is scheduled for {{nextSessionDate}}</li>
        <li><strong>24/7 Support:</strong> Our team is here to help with any questions</li>
      </ul>

      <h2>Quick Start Guide</h2>
      <p>To get started, {{studentName}} should:</p>
      <ol>
        <li>Log in to the SCHROOL platform</li>
        <li>Complete the diagnostic assessment (15 minutes)</li>
        <li>Start the first lesson in their personalized learning path</li>
        <li>Join the first live session to meet their teacher</li>
      </ol>

      <p style="text-align: center; margin: 30px 0;">
        <a href="https://schroolapp-athkxnrz.manus.space/student-dashboard" class="cta-button">Access Student Dashboard</a>
      </p>

      <h2>Your Enrollment Details</h2>
      <ul>
        <li><strong>Program:</strong> Year 5-9 Mathematics Excellence</li>
        <li><strong>Student:</strong> {{studentName}}</li>
        <li><strong>Session Days:</strong> {{preferredDays}}</li>
        <li><strong>Session Time:</strong> 4:00 PM - 5:00 PM (Your Timezone)</li>
      </ul>

      <p>We're committed to making {{studentName}}'s learning experience exceptional. If you have any questions or need assistance, please don't hesitate to reach out.</p>

      <p>Happy learning!<br>
      <strong>The SCHROOL Team</strong></p>
    </div>

    <div class="footer">
      <p>This is an automated email. Please do not reply directly.</p>
      <p><a href="{{unsubscribeLink}}" style="color: #667eea; text-decoration: none;">Unsubscribe from emails</a></p>
    </div>
  </div>
</body>
</html>
    `,
    bodyText: `
Welcome to SCHROOL!

Dear {{parentName}},

Congratulations! {{studentName}} is now enrolled in the Year 5-9 Mathematics Excellence program. We're thrilled to have you join our learning community.

WHAT HAPPENS NEXT?
- Access Your Dashboard: Log in to view {{studentName}}'s progress and learning materials
- First Lesson Ready: {{studentName}} can start with our introductory lesson whenever ready
- Live Sessions: Your first Zoom session is scheduled for {{nextSessionDate}}
- 24/7 Support: Our team is here to help with any questions

QUICK START GUIDE
To get started, {{studentName}} should:
1. Log in to the SCHROOL platform
2. Complete the diagnostic assessment (15 minutes)
3. Start the first lesson in their personalized learning path
4. Join the first live session to meet their teacher

Access Student Dashboard: https://schroolapp-athkxnrz.manus.space/student-dashboard

YOUR ENROLLMENT DETAILS
- Program: Year 5-9 Mathematics Excellence
- Student: {{studentName}}
- Session Days: {{preferredDays}}
- Session Time: 4:00 PM - 5:00 PM (Your Timezone)

We're committed to making {{studentName}}'s learning experience exceptional. If you have any questions or need assistance, please don't hesitate to reach out.

Happy learning!
The SCHROOL Team

---
Unsubscribe: {{unsubscribeLink}}
    `,
  },

  // Email 2: Day 1 - Encourage First Lesson
  {
    sequenceOrder: 2,
    delayDays: 1,
    subject: "{{studentName}} is Ready! Start Your First Lesson Today 📚",
    bodyHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { background: #f9f9f9; padding: 30px; margin: 20px 0; border-radius: 8px; }
    .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; font-weight: bold; }
    .cta-button:hover { background: #764ba2; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    .highlight { color: #667eea; font-weight: bold; }
    .lesson-card { background: white; padding: 20px; margin: 15px 0; border-left: 4px solid #667eea; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Let's Get Started! 🚀</h1>
      <p>{{studentName}}'s first lesson is ready</p>
    </div>

    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>We hope {{studentName}} is excited about starting their SCHROOL journey! The first lesson is now available and ready to explore.</p>

      <div class="lesson-card">
        <h3>📖 First Lesson: Foundations of Mathematics</h3>
        <p>Duration: 15-20 minutes</p>
        <p>This introductory lesson covers the fundamental concepts {{studentName}} will need for success in the program. It includes:</p>
        <ul>
          <li>Interactive video content</li>
          <li>Practice exercises</li>
          <li>Instant feedback</li>
        </ul>
      </div>

      <p><strong>Why Start Today?</strong></p>
      <ul>
        <li>Build momentum early in the program</li>
        <li>Get familiar with the platform</li>
        <li>Prepare for the first live session</li>
      </ul>

      <p style="text-align: center; margin: 30px 0;">
        <a href="https://schroolapp-athkxnrz.manus.space/lessons/1" class="cta-button">Start First Lesson Now</a>
      </p>

      <p><strong>Tip:</strong> Parents can monitor progress from the parent dashboard. You'll see {{studentName}}'s lesson completion, quiz scores, and overall progress.</p>

      <p>Questions? Our support team is available 24/7.</p>

      <p>Best regards,<br>
      <strong>The SCHROOL Team</strong></p>
    </div>

    <div class="footer">
      <p>This is an automated email. Please do not reply directly.</p>
      <p><a href="{{unsubscribeLink}}" style="color: #667eea; text-decoration: none;">Unsubscribe from emails</a></p>
    </div>
  </div>
</body>
</html>
    `,
    bodyText: `
Let's Get Started!

Hi {{parentName}},

We hope {{studentName}} is excited about starting their SCHROOL journey! The first lesson is now available and ready to explore.

FIRST LESSON: Foundations of Mathematics
Duration: 15-20 minutes

This introductory lesson covers the fundamental concepts {{studentName}} will need for success in the program. It includes:
- Interactive video content
- Practice exercises
- Instant feedback

WHY START TODAY?
- Build momentum early in the program
- Get familiar with the platform
- Prepare for the first live session

Start First Lesson Now: https://schroolapp-athkxnrz.manus.space/lessons/1

TIP: Parents can monitor progress from the parent dashboard. You'll see {{studentName}}'s lesson completion, quiz scores, and overall progress.

Questions? Our support team is available 24/7.

Best regards,
The SCHROOL Team

---
Unsubscribe: {{unsubscribeLink}}
    `,
  },

  // Email 3: Day 3 - Progress Check-in
  {
    sequenceOrder: 3,
    delayDays: 3,
    subject: "Great Progress, {{studentName}}! 🌟 Here's What's Next",
    bodyHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { background: #f9f9f9; padding: 30px; margin: 20px 0; border-radius: 8px; }
    .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; font-weight: bold; }
    .cta-button:hover { background: #764ba2; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    .highlight { color: #667eea; font-weight: bold; }
    .stats { background: white; padding: 20px; margin: 15px 0; border-radius: 4px; text-align: center; }
    .stat-item { display: inline-block; margin: 10px 20px; }
    .stat-number { font-size: 28px; font-weight: bold; color: #667eea; }
    .stat-label { font-size: 12px; color: #666; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Fantastic Start! 🌟</h1>
      <p>{{studentName}}'s progress is impressive</p>
    </div>

    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>We're delighted with {{studentName}}'s progress over the past few days! They're off to a fantastic start in the SCHROOL program.</p>

      <div class="stats">
        <div class="stat-item">
          <div class="stat-number">{{lessonsCompleted}}</div>
          <div class="stat-label">Lessons Completed</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">{{progressPercentage}}%</div>
          <div class="stat-label">Program Progress</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">{{averageScore}}</div>
          <div class="stat-label">Average Score</div>
        </div>
      </div>

      <h2>What's Next?</h2>
      <p>{{studentName}} is ready to continue with:</p>
      <ul>
        <li><strong>Lesson 2:</strong> {{nextLesson}} (Estimated 20 minutes)</li>
        <li><strong>Live Session:</strong> Coming up on {{nextSessionDate}} at 4:00 PM</li>
        <li><strong>Practice Exercises:</strong> New challenges available based on their learning level</li>
      </ul>

      <p style="text-align: center; margin: 30px 0;">
        <a href="https://schroolapp-athkxnrz.manus.space/student-dashboard" class="cta-button">Continue Learning</a>
      </p>

      <h2>Parent Tip</h2>
      <p>You can view detailed progress analytics in your parent dashboard, including:</p>
      <ul>
        <li>Time spent on each lesson</li>
        <li>Quiz performance by topic</li>
        <li>Strengths and areas for improvement</li>
        <li>Recommended next steps</li>
      </ul>

      <p>Keep up the excellent work, {{studentName}}! 🎉</p>

      <p>Best regards,<br>
      <strong>The SCHROOL Team</strong></p>
    </div>

    <div class="footer">
      <p>This is an automated email. Please do not reply directly.</p>
      <p><a href="{{unsubscribeLink}}" style="color: #667eea; text-decoration: none;">Unsubscribe from emails</a></p>
    </div>
  </div>
</body>
</html>
    `,
    bodyText: `
Fantastic Start!

Hi {{parentName}},

We're delighted with {{studentName}}'s progress over the past few days! They're off to a fantastic start in the SCHROOL program.

PROGRESS SUMMARY
- Lessons Completed: {{lessonsCompleted}}
- Program Progress: {{progressPercentage}}%
- Average Score: {{averageScore}}

WHAT'S NEXT?
{{studentName}} is ready to continue with:
- Lesson 2: {{nextLesson}} (Estimated 20 minutes)
- Live Session: Coming up on {{nextSessionDate}} at 4:00 PM
- Practice Exercises: New challenges available based on their learning level

Continue Learning: https://schroolapp-athkxnrz.manus.space/student-dashboard

PARENT TIP
You can view detailed progress analytics in your parent dashboard, including:
- Time spent on each lesson
- Quiz performance by topic
- Strengths and areas for improvement
- Recommended next steps

Keep up the excellent work, {{studentName}}! 🎉

Best regards,
The SCHROOL Team

---
Unsubscribe: {{unsubscribeLink}}
    `,
  },

  // Email 4: Day 7 - Week 1 Summary
  {
    sequenceOrder: 4,
    delayDays: 7,
    subject: "Week 1 Complete! 🏆 {{studentName}}'s Learning Summary",
    bodyHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { background: #f9f9f9; padding: 30px; margin: 20px 0; border-radius: 8px; }
    .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; font-weight: bold; }
    .cta-button:hover { background: #764ba2; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    .highlight { color: #667eea; font-weight: bold; }
    .achievement { background: white; padding: 15px; margin: 10px 0; border-radius: 4px; border-left: 4px solid #ffc107; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Week 1 Complete! 🏆</h1>
      <p>{{studentName}}'s first week summary</p>
    </div>

    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>What an amazing first week! {{studentName}} has made outstanding progress in their SCHROOL learning journey. Here's a summary of their achievements:</p>

      <h2>📊 Week 1 Statistics</h2>
      <ul>
        <li><strong>Total Learning Time:</strong> {{totalHours}} hours</li>
        <li><strong>Lessons Completed:</strong> {{lessonsCompleted}}/23</li>
        <li><strong>Exercises Completed:</strong> {{exercisesCompleted}}</li>
        <li><strong>Average Quiz Score:</strong> {{averageScore}}%</li>
        <li><strong>Consistency:</strong> {{daysActive}} days active this week</li>
      </ul>

      <div class="achievement">
        <h3>🌟 Achievement Unlocked!</h3>
        <p><strong>Week 1 Champion:</strong> Completed first week with {{progressPercentage}}% progress!</p>
      </div>

      <h2>Strengths Identified</h2>
      <p>{{studentName}} shows particular strength in:</p>
      <ul>
        <li>{{strength1}}</li>
        <li>{{strength2}}</li>
      </ul>

      <h2>Areas for Growth</h2>
      <p>To maximize learning, {{studentName}} might focus on:</p>
      <ul>
        <li>{{improvementArea1}}</li>
        <li>{{improvementArea2}}</li>
      </ul>

      <p style="text-align: center; margin: 30px 0;">
        <a href="https://schroolapp-athkxnrz.manus.space/parent-dashboard" class="cta-button">View Detailed Report</a>
      </p>

      <h2>Looking Ahead to Week 2</h2>
      <p>{{studentName}} is on track to:</p>
      <ul>
        <li>Complete {{week2LessonsTarget}} more lessons</li>
        <li>Participate in {{week2SessionsCount}} live learning sessions</li>
        <li>Strengthen skills in {{week2Focus}}</li>
      </ul>

      <p>We're incredibly proud of {{studentName}}'s dedication and progress. Keep up this fantastic momentum!</p>

      <p>Best regards,<br>
      <strong>The SCHROOL Team</strong></p>
    </div>

    <div class="footer">
      <p>This is an automated email. Please do not reply directly.</p>
      <p><a href="{{unsubscribeLink}}" style="color: #667eea; text-decoration: none;">Unsubscribe from emails</a></p>
    </div>
  </div>
</body>
</html>
    `,
    bodyText: `
Week 1 Complete! 🏆

Hi {{parentName}},

What an amazing first week! {{studentName}} has made outstanding progress in their SCHROOL learning journey. Here's a summary of their achievements:

WEEK 1 STATISTICS
- Total Learning Time: {{totalHours}} hours
- Lessons Completed: {{lessonsCompleted}}/23
- Exercises Completed: {{exercisesCompleted}}
- Average Quiz Score: {{averageScore}}%
- Consistency: {{daysActive}} days active this week

ACHIEVEMENT UNLOCKED!
🌟 Week 1 Champion: Completed first week with {{progressPercentage}}% progress!

STRENGTHS IDENTIFIED
{{studentName}} shows particular strength in:
- {{strength1}}
- {{strength2}}

AREAS FOR GROWTH
To maximize learning, {{studentName}} might focus on:
- {{improvementArea1}}
- {{improvementArea2}}

View Detailed Report: https://schroolapp-athkxnrz.manus.space/parent-dashboard

LOOKING AHEAD TO WEEK 2
{{studentName}} is on track to:
- Complete {{week2LessonsTarget}} more lessons
- Participate in {{week2SessionsCount}} live learning sessions
- Strengthen skills in {{week2Focus}}

We're incredibly proud of {{studentName}}'s dedication and progress. Keep up this fantastic momentum!

Best regards,
The SCHROOL Team

---
Unsubscribe: {{unsubscribeLink}}
    `,
  },

  // Email 5: Day 14 - Mid-Course Motivation
  {
    sequenceOrder: 5,
    delayDays: 14,
    subject: "Halfway There! 💪 {{studentName}}'s Mid-Course Update",
    bodyHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { background: #f9f9f9; padding: 30px; margin: 20px 0; border-radius: 8px; }
    .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; font-weight: bold; }
    .cta-button:hover { background: #764ba2; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    .highlight { color: #667eea; font-weight: bold; }
    .progress-bar { background: #e0e0e0; height: 20px; border-radius: 10px; overflow: hidden; margin: 15px 0; }
    .progress-fill { background: linear-gradient(90deg, #667eea, #764ba2); height: 100%; width: {{progressPercentage}}%; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Halfway There! 💪</h1>
      <p>{{studentName}}'s mid-course update</p>
    </div>

    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>We're thrilled to report that {{studentName}} has reached the halfway point of the program! This is a major milestone, and we wanted to celebrate their incredible progress.</p>

      <h2>📈 Mid-Course Progress</h2>
      <p><strong>Overall Progress:</strong> {{progressPercentage}}% Complete</p>
      <div class="progress-bar">
        <div class="progress-fill"></div>
      </div>

      <ul>
        <li><strong>Lessons Completed:</strong> {{lessonsCompleted}}/23</li>
        <li><strong>Total Learning Hours:</strong> {{totalHours}}</li>
        <li><strong>Quiz Average:</strong> {{averageScore}}%</li>
        <li><strong>Live Sessions Attended:</strong> {{sessionsAttended}}</li>
        <li><strong>Badges Earned:</strong> {{badgesEarned}}</li>
      </ul>

      <h2>🌟 What's Working Well</h2>
      <p>{{studentName}} excels in:</p>
      <ul>
        <li>{{strength1}}</li>
        <li>{{strength2}}</li>
        <li>{{strength3}}</li>
      </ul>

      <h2>🎯 Final Stretch Strategy</h2>
      <p>To maximize learning in the second half, we recommend:</p>
      <ul>
        <li>Focus on {{recommendedFocus}} topics</li>
        <li>Attend all remaining live sessions for personalized guidance</li>
        <li>Complete practice exercises for {{recommendedPractice}}</li>
        <li>Review previous lessons if needed</li>
      </ul>

      <p style="text-align: center; margin: 30px 0;">
        <a href="https://schroolapp-athkxnrz.manus.space/student-dashboard" class="cta-button">Continue to Finish Line</a>
      </p>

      <h2>Parent Support</h2>
      <p>You can help {{studentName}} finish strong by:</p>
      <ul>
        <li>Encouraging consistent daily practice (20-30 minutes)</li>
        <li>Celebrating progress and achievements</li>
        <li>Helping them prepare for live sessions</li>
        <li>Reviewing progress reports weekly</li>
      </ul>

      <p>{{studentName}} is doing amazing! We're confident they'll complete the program with flying colors.</p>

      <p>Best regards,<br>
      <strong>The SCHROOL Team</strong></p>
    </div>

    <div class="footer">
      <p>This is an automated email. Please do not reply directly.</p>
      <p><a href="{{unsubscribeLink}}" style="color: #667eea; text-decoration: none;">Unsubscribe from emails</a></p>
    </div>
  </div>
</body>
</html>
    `,
    bodyText: `
Halfway There! 💪

Hi {{parentName}},

We're thrilled to report that {{studentName}} has reached the halfway point of the program! This is a major milestone, and we wanted to celebrate their incredible progress.

MID-COURSE PROGRESS
Overall Progress: {{progressPercentage}}% Complete

- Lessons Completed: {{lessonsCompleted}}/23
- Total Learning Hours: {{totalHours}}
- Quiz Average: {{averageScore}}%
- Live Sessions Attended: {{sessionsAttended}}
- Badges Earned: {{badgesEarned}}

WHAT'S WORKING WELL
{{studentName}} excels in:
- {{strength1}}
- {{strength2}}
- {{strength3}}

FINAL STRETCH STRATEGY
To maximize learning in the second half, we recommend:
- Focus on {{recommendedFocus}} topics
- Attend all remaining live sessions for personalized guidance
- Complete practice exercises for {{recommendedPractice}}
- Review previous lessons if needed

Continue to Finish Line: https://schroolapp-athkxnrz.manus.space/student-dashboard

PARENT SUPPORT
You can help {{studentName}} finish strong by:
- Encouraging consistent daily practice (20-30 minutes)
- Celebrating progress and achievements
- Helping them prepare for live sessions
- Reviewing progress reports weekly

{{studentName}} is doing amazing! We're confident they'll complete the program with flying colors.

Best regards,
The SCHROOL Team

---
Unsubscribe: {{unsubscribeLink}}
    `,
  },

  // Email 6: Day 21 - Parent Engagement
  {
    sequenceOrder: 6,
    delayDays: 21,
    subject: "How You Can Support {{studentName}}'s Success 👨‍👩‍👧",
    bodyHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { background: #f9f9f9; padding: 30px; margin: 20px 0; border-radius: 8px; }
    .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; font-weight: bold; }
    .cta-button:hover { background: #764ba2; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    .highlight { color: #667eea; font-weight: bold; }
    .tip-box { background: white; padding: 20px; margin: 15px 0; border-radius: 4px; border-left: 4px solid #667eea; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Parent Support Guide 👨‍👩‍👧</h1>
      <p>Maximize {{studentName}}'s learning outcomes</p>
    </div>

    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>{{studentName}} is making excellent progress! Research shows that parental involvement is one of the strongest predictors of academic success. Here are practical ways you can support their learning journey.</p>

      <h2>📱 Dashboard Features You Should Know</h2>
      <div class="tip-box">
        <h3>Real-Time Progress Tracking</h3>
        <p>Monitor {{studentName}}'s daily activity, quiz scores, and lesson completion. Set realistic goals together and celebrate milestones.</p>
      </div>

      <div class="tip-box">
        <h3>Performance Analytics</h3>
        <p>Identify strengths and areas for improvement. Use this data to have meaningful conversations about their learning.</p>
      </div>

      <div class="tip-box">
        <h3>Teacher Communication</h3>
        <p>Message their teacher directly with questions or concerns. Teachers typically respond within 24 hours.</p>
      </div>

      <h2>💡 5 Tips for Supporting {{studentName}}</h2>
      <ol>
        <li><strong>Create a Learning Space:</strong> Designate a quiet, distraction-free area for studying</li>
        <li><strong>Set Consistent Schedules:</strong> Encourage {{studentName}} to study at the same time daily (20-30 minutes)</li>
        <li><strong>Celebrate Achievements:</strong> Acknowledge progress, not just perfection</li>
        <li><strong>Ask Meaningful Questions:</strong> "What did you learn today?" rather than "Did you do your homework?"</li>
        <li><strong>Attend Live Sessions:</strong> Show interest by asking about their Zoom sessions</li>
      </ol>

      <p style="text-align: center; margin: 30px 0;">
        <a href="https://schroolapp-athkxnrz.manus.space/parent-dashboard" class="cta-button">Access Parent Dashboard</a>
      </p>

      <h2>📞 Need Help?</h2>
      <p>Our support team is available 24/7. You can:</p>
      <ul>
        <li>Message {{studentName}}'s teacher directly</li>
        <li>Contact our support team via the dashboard</li>
        <li>Schedule a parent-teacher conference</li>
      </ul>

      <p>Thank you for your partnership in {{studentName}}'s education. Together, we're building a foundation for lifelong learning success!</p>

      <p>Best regards,<br>
      <strong>The SCHROOL Team</strong></p>
    </div>

    <div class="footer">
      <p>This is an automated email. Please do not reply directly.</p>
      <p><a href="{{unsubscribeLink}}" style="color: #667eea; text-decoration: none;">Unsubscribe from emails</a></p>
    </div>
  </div>
</body>
</html>
    `,
    bodyText: `
Parent Support Guide 👨‍👩‍👧

Hi {{parentName}},

{{studentName}} is making excellent progress! Research shows that parental involvement is one of the strongest predictors of academic success. Here are practical ways you can support their learning journey.

DASHBOARD FEATURES YOU SHOULD KNOW

Real-Time Progress Tracking
Monitor {{studentName}}'s daily activity, quiz scores, and lesson completion. Set realistic goals together and celebrate milestones.

Performance Analytics
Identify strengths and areas for improvement. Use this data to have meaningful conversations about their learning.

Teacher Communication
Message their teacher directly with questions or concerns. Teachers typically respond within 24 hours.

5 TIPS FOR SUPPORTING {{studentName}}

1. Create a Learning Space: Designate a quiet, distraction-free area for studying
2. Set Consistent Schedules: Encourage {{studentName}} to study at the same time daily (20-30 minutes)
3. Celebrate Achievements: Acknowledge progress, not just perfection
4. Ask Meaningful Questions: "What did you learn today?" rather than "Did you do your homework?"
5. Attend Live Sessions: Show interest by asking about their Zoom sessions

Access Parent Dashboard: https://schroolapp-athkxnrz.manus.space/parent-dashboard

NEED HELP?
Our support team is available 24/7. You can:
- Message {{studentName}}'s teacher directly
- Contact our support team via the dashboard
- Schedule a parent-teacher conference

Thank you for your partnership in {{studentName}}'s education. Together, we're building a foundation for lifelong learning success!

Best regards,
The SCHROOL Team

---
Unsubscribe: {{unsubscribeLink}}
    `,
  },

  // Email 7: Day 30 - Month Review & Next Steps
  {
    sequenceOrder: 7,
    delayDays: 30,
    subject: "One Month Milestone! 🎉 {{studentName}}'s Comprehensive Review",
    bodyHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { background: #f9f9f9; padding: 30px; margin: 20px 0; border-radius: 8px; }
    .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; font-weight: bold; }
    .cta-button:hover { background: #764ba2; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    .highlight { color: #667eea; font-weight: bold; }
    .report-card { background: white; padding: 20px; margin: 15px 0; border-radius: 4px; }
    .grade { display: inline-block; background: #667eea; color: white; padding: 10px 15px; border-radius: 4px; margin: 5px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>One Month Milestone! 🎉</h1>
      <p>{{studentName}}'s comprehensive month review</p>
    </div>

    <div class="content">
      <p>Hi {{parentName}},</p>
      
      <p>Congratulations! {{studentName}} has completed one full month in the SCHROOL program. This is an excellent opportunity to reflect on their growth and plan for continued success.</p>

      <h2>📊 One-Month Report Card</h2>
      <div class="report-card">
        <h3>Overall Performance</h3>
        <p>
          <span class="grade">Progress: {{progressPercentage}}%</span>
          <span class="grade">Engagement: {{engagementScore}}/10</span>
          <span class="grade">Achievement: {{achievementScore}}/10</span>
        </p>
      </div>

      <h2>📈 Key Metrics</h2>
      <ul>
        <li><strong>Total Learning Hours:</strong> {{totalHours}} hours</li>
        <li><strong>Lessons Completed:</strong> {{lessonsCompleted}}/23 ({{lessonsPercentage}}%)</li>
        <li><strong>Exercises Completed:</strong> {{exercisesCompleted}}</li>
        <li><strong>Average Quiz Score:</strong> {{averageScore}}%</li>
        <li><strong>Live Sessions Attended:</strong> {{sessionsAttended}}/{{totalSessions}}</li>
        <li><strong>Days Active:</strong> {{daysActive}} out of 30</li>
        <li><strong>Badges Earned:</strong> {{badgesEarned}}</li>
      </ul>

      <h2>🌟 Achievements & Strengths</h2>
      <p>{{studentName}} has demonstrated exceptional ability in:</p>
      <ul>
        <li>{{strength1}}</li>
        <li>{{strength2}}</li>
        <li>{{strength3}}</li>
      </ul>

      <h2>🎯 Growth Areas & Recommendations</h2>
      <p>To continue improving, we recommend focusing on:</p>
      <ul>
        <li>{{improvementArea1}}</li>
        <li>{{improvementArea2}}</li>
      </ul>

      <h2>📅 Next Month Goals</h2>
      <p>Based on current progress, {{studentName}} should aim to:</p>
      <ul>
        <li>Complete {{nextMonthLessonsTarget}} more lessons</li>
        <li>Achieve {{nextMonthScoreTarget}}% average on quizzes</li>
        <li>Attend all {{nextMonthSessionsTarget}} live sessions</li>
        <li>Earn {{nextMonthBadgesTarget}} new badges</li>
      </ul>

      <p style="text-align: center; margin: 30px 0;">
        <a href="https://schroolapp-athkxnrz.manus.space/parent-dashboard" class="cta-button">View Full Report</a>
      </p>

      <h2>💬 Teacher Feedback</h2>
      <p><em>"{{teacherFeedback}}"</em></p>
      <p>— {{teacherName}}, SCHROOL Teacher</p>

      <h2>What's Coming Next?</h2>
      <p>In the next month, {{studentName}} will:</p>
      <ul>
        <li>Explore advanced topics in {{nextTopics}}</li>
        <li>Participate in group learning sessions</li>
        <li>Complete a comprehensive progress assessment</li>
        <li>Receive personalized learning recommendations</li>
      </ul>

      <p>We're incredibly proud of {{studentName}}'s dedication and progress. Keep up this amazing momentum!</p>

      <p>Best regards,<br>
      <strong>The SCHROOL Team</strong></p>
    </div>

    <div class="footer">
      <p>This is an automated email. Please do not reply directly.</p>
      <p><a href="{{unsubscribeLink}}" style="color: #667eea; text-decoration: none;">Unsubscribe from emails</a></p>
    </div>
  </div>
</body>
</html>
    `,
    bodyText: `
One Month Milestone! 🎉

Hi {{parentName}},

Congratulations! {{studentName}} has completed one full month in the SCHROOL program. This is an excellent opportunity to reflect on their growth and plan for continued success.

ONE-MONTH REPORT CARD

Overall Performance
- Progress: {{progressPercentage}}%
- Engagement: {{engagementScore}}/10
- Achievement: {{achievementScore}}/10

KEY METRICS
- Total Learning Hours: {{totalHours}} hours
- Lessons Completed: {{lessonsCompleted}}/23 ({{lessonsPercentage}}%)
- Exercises Completed: {{exercisesCompleted}}
- Average Quiz Score: {{averageScore}}%
- Live Sessions Attended: {{sessionsAttended}}/{{totalSessions}}
- Days Active: {{daysActive}} out of 30
- Badges Earned: {{badgesEarned}}

ACHIEVEMENTS & STRENGTHS
{{studentName}} has demonstrated exceptional ability in:
- {{strength1}}
- {{strength2}}
- {{strength3}}

GROWTH AREAS & RECOMMENDATIONS
To continue improving, we recommend focusing on:
- {{improvementArea1}}
- {{improvementArea2}}

NEXT MONTH GOALS
Based on current progress, {{studentName}} should aim to:
- Complete {{nextMonthLessonsTarget}} more lessons
- Achieve {{nextMonthScoreTarget}}% average on quizzes
- Attend all {{nextMonthSessionsTarget}} live sessions
- Earn {{nextMonthBadgesTarget}} new badges

View Full Report: https://schroolapp-athkxnrz.manus.space/parent-dashboard

TEACHER FEEDBACK
"{{teacherFeedback}}"
— {{teacherName}}, SCHROOL Teacher

WHAT'S COMING NEXT?
In the next month, {{studentName}} will:
- Explore advanced topics in {{nextTopics}}
- Participate in group learning sessions
- Complete a comprehensive progress assessment
- Receive personalized learning recommendations

We're incredibly proud of {{studentName}}'s dedication and progress. Keep up this amazing momentum!

Best regards,
The SCHROOL Team

---
Unsubscribe: {{unsubscribeLink}}
    `,
  },
];

/**
 * Get email template by sequence order
 */
export function getEmailTemplate(sequenceOrder: number): EmailTemplate | undefined {
  return emailSequences.find((seq) => seq.sequenceOrder === sequenceOrder);
}

/**
 * Get all email templates
 */
export function getAllEmailTemplates(): EmailTemplate[] {
  return emailSequences;
}
