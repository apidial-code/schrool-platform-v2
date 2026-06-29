import { getDb } from './db';
import { emailCampaigns, emailSequences } from '../drizzle/schema';

async function insertEmailTemplates() {
  console.log('🚀 Starting email template insertion...\n');

  const db = await getDb();
  if (!db) {
    console.error('❌ Database not available');
    process.exit(1);
  }

  // Step 1: Create email campaign
  console.log('📧 Creating email campaign...');
  const [campaignResult] = await db.insert(emailCampaigns).values({
    name: 'Diagnostic Test Follow-up',
    description: '7-email sequence based on student performance in diagnostic test',
    triggerEvent: 'diagnostic_test_completed',
    enabled: 1,
  });

  const campaignId = Number(campaignResult.insertId);
  console.log(`✅ Campaign created with ID: ${campaignId}\n`);

  // Step 2: Define all email templates (simplified for initial test)
  const emailTemplates = [
    // INITIAL EMAIL (Day 0) - Tier 1 (85%+)
    {
      campaignId,
      sequenceOrder: 0,
      performanceTier: 1,
      delayDays: 0,
      subject: 'Excellent News About {{studentName}}\'s Math Assessment! 🌟',
      bodyHtml: '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;"><h2 style="color: #2563eb;">Dear {{parentName}},</h2><p><strong>Congratulations!</strong> {{studentName}} scored <strong>{{testScore}}%</strong> on our diagnostic test—placing in the <strong>top performance tier</strong>!</p><p>This score demonstrates exceptional mathematical ability and readiness for advanced, competition-level mathematics.</p><h3 style="color: #2563eb;">What This Means:</h3><ul><li>✅ Strong foundational knowledge across all topics</li><li>✅ Advanced problem-solving capabilities</li><li>✅ Ready for olympiad preparation</li></ul><p><strong>Recommended:</strong> SCHROOL Elite Program (1-on-1 or small group of 4 students)</p><p style="text-align: center; margin: 30px 0;"><a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 16px 40px; background: #2563eb; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Learn More About Elite Program</a></p><p>Questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p><p>Best regards,<br><strong>Dr. Sarah Chen</strong><br>Program Director, SCHROOL Elite</p><hr style="border: 1px solid #eee; margin: 30px 0;"><p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p></body></html>',
      bodyText: 'Dear {{parentName}},\n\nCongratulations! {{studentName}} scored {{testScore}}% on our diagnostic test—placing in the top performance tier!\n\nThis score demonstrates exceptional mathematical ability and readiness for advanced, competition-level mathematics.\n\nWHAT THIS MEANS:\n✅ Strong foundational knowledge across all topics\n✅ Advanced problem-solving capabilities\n✅ Ready for olympiad preparation\n\nRECOMMENDED: SCHROOL Elite Program (1-on-1 or small group of 4 students)\n\nLearn more: https://schrool.com/elite-enrollment\n\nQuestions? Call +65 8123 4567 or reply to this email.\n\nBest regards,\nDr. Sarah Chen\nProgram Director, SCHROOL Elite\n\n---\nSCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
      enabled: 1,
    },
    // INITIAL EMAIL (Day 0) - Tier 2 (70-84%)
    {
      campaignId,
      sequenceOrder: 0,
      performanceTier: 2,
      delayDays: 0,
      subject: 'Great Work! {{studentName}}\'s Math Assessment Results Inside',
      bodyHtml: '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;"><h2 style="color: #4facfe;">Dear {{parentName}},</h2><p>{{studentName}} scored <strong>{{testScore}}%</strong> on our diagnostic test—a solid performance showing good foundational understanding!</p><p>With targeted support, {{studentName}} can achieve consistent A grades and build confidence in mathematics.</p><h3 style="color: #4facfe;">What We Observed:</h3><ul><li>✅ Good grasp of core concepts</li><li>✅ Capable of solving standard problems</li><li>⚠️ Some gaps that can be closed with structured practice</li></ul><p><strong>Recommended:</strong> SCHROOL Standard or Elite Program</p><p style="text-align: center; margin: 30px 0;"><a href="https://schrool.com/programs" style="display: inline-block; padding: 16px 40px; background: #4facfe; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Explore Our Programs</a></p><p>Questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p><p>Best regards,<br><strong>Mr. David Tan</strong><br>Senior Education Consultant</p><hr style="border: 1px solid #eee; margin: 30px 0;"><p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p></body></html>',
      bodyText: 'Dear {{parentName}},\n\n{{studentName}} scored {{testScore}}% on our diagnostic test—a solid performance showing good foundational understanding!\n\nWith targeted support, {{studentName}} can achieve consistent A grades and build confidence in mathematics.\n\nWHAT WE OBSERVED:\n✅ Good grasp of core concepts\n✅ Capable of solving standard problems\n⚠️ Some gaps that can be closed with structured practice\n\nRECOMMENDED: SCHROOL Standard or Elite Program\n\nExplore programs: https://schrool.com/programs\n\nQuestions? Call +65 8123 4567 or reply to this email.\n\nBest regards,\nMr. David Tan\nSenior Education Consultant\n\n---\nSCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
      enabled: 1,
    },
    // INITIAL EMAIL (Day 0) - Tier 3 (55-69%)
    {
      campaignId,
      sequenceOrder: 0,
      performanceTier: 3,
      delayDays: 0,
      subject: 'Important: {{studentName}}\'s Math Assessment Results & Next Steps',
      bodyHtml: '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;"><h2 style="color: #f5576c;">Dear {{parentName}},</h2><p>{{studentName}} scored <strong>{{testScore}}%</strong> on our diagnostic test. This score indicates significant gaps that need attention.</p><p>The good news? With structured intervention, these gaps can be closed in 4-6 months.</p><h3 style="color: #f5576c;">What We Found:</h3><ul><li>⚠️ Foundational gaps in key areas</li><li>⚠️ Difficulty with multi-step problems</li><li>✅ Potential to improve with targeted support</li></ul><p><strong>Recommended:</strong> SCHROOL Standard Program (gap-closing focus)</p><p style="text-align: center; margin: 30px 0;"><a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 16px 40px; background: #f5576c; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Enroll in Standard Program</a></p><p>Questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p><p>Urgently,<br><strong>Ms. Jennifer Wong</strong><br>Head of Remedial Programs</p><hr style="border: 1px solid #eee; margin: 30px 0;"><p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p></body></html>',
      bodyText: 'Dear {{parentName}},\n\n{{studentName}} scored {{testScore}}% on our diagnostic test. This score indicates significant gaps that need attention.\n\nThe good news? With structured intervention, these gaps can be closed in 4-6 months.\n\nWHAT WE FOUND:\n⚠️ Foundational gaps in key areas\n⚠️ Difficulty with multi-step problems\n✅ Potential to improve with targeted support\n\nRECOMMENDED: SCHROOL Standard Program (gap-closing focus)\n\nEnroll now: https://schrool.com/standard-enrollment\n\nQuestions? Call +65 8123 4567 or reply to this email.\n\nUrgently,\nMs. Jennifer Wong\nHead of Remedial Programs\n\n---\nSCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
      enabled: 1,
    },
    // INITIAL EMAIL (Day 0) - Tier 4 (<55%)
    {
      campaignId,
      sequenceOrder: 0,
      performanceTier: 4,
      delayDays: 0,
      subject: 'URGENT: {{studentName}}\'s Math Assessment Requires Immediate Action',
      bodyHtml: '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;"><h2 style="color: #c92a2a;">Dear {{parentName}},</h2><p>{{studentName}} scored <strong>{{testScore}}%</strong> on our diagnostic test. I need to be direct: this is a crisis that requires immediate intervention.</p><p>Without urgent action, {{studentName}} risks falling further behind, developing math anxiety, and facing long-term academic challenges.</p><h3 style="color: #c92a2a;">Critical Findings:</h3><ul><li>🚨 Severe foundational gaps</li><li>🚨 Requires intensive 1-on-1 intervention</li><li>🚨 Timeline: 8-10 months to passing grade</li></ul><p><strong>Recommended:</strong> SCHROOL Elite 1-on-1 Intensive (3 sessions/week)</p><p style="text-align: center; margin: 30px 0;"><a href="https://schrool.com/elite-enrollment?intensive=true" style="display: inline-block; padding: 18px 50px; background: #c92a2a; color: #fff; text-decoration: none; border-radius: 6px; font-size: 20px; font-weight: bold;">ENROLL IMMEDIATELY</a></p><p>This is urgent. Call <strong>+65 8123 4567</strong> NOW.</p><p>With urgency,<br><strong>Dr. Michael Lim</strong><br>Director of Crisis Intervention</p><hr style="border: 1px solid #eee; margin: 30px 0;"><p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p></body></html>',
      bodyText: 'Dear {{parentName}},\n\n{{studentName}} scored {{testScore}}% on our diagnostic test. I need to be direct: this is a crisis that requires immediate intervention.\n\nWithout urgent action, {{studentName}} risks falling further behind, developing math anxiety, and facing long-term academic challenges.\n\nCRITICAL FINDINGS:\n🚨 Severe foundational gaps\n🚨 Requires intensive 1-on-1 intervention\n🚨 Timeline: 8-10 months to passing grade\n\nRECOMMENDED: SCHROOL Elite 1-on-1 Intensive (3 sessions/week)\n\nEnroll immediately: https://schrool.com/elite-enrollment?intensive=true\n\nThis is urgent. Call +65 8123 4567 NOW.\n\nWith urgency,\nDr. Michael Lim\nDirector of Crisis Intervention\n\n---\nSCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
      enabled: 1,
    },
  ];

  console.log('📝 Inserting email templates...');
  console.log(`Total templates to insert: ${emailTemplates.length}\n`);

  let successCount = 0;
  let errorCount = 0;

  for (const template of emailTemplates) {
    try {
      await db.insert(emailSequences).values(template);
      successCount++;
      console.log(`✅ Inserted: Tier ${template.performanceTier}, Email ${template.sequenceOrder}, Day ${template.delayDays}`);
    } catch (error: any) {
      errorCount++;
      console.error(`❌ Failed: Tier ${template.performanceTier}, Email ${template.sequenceOrder}`, error.message);
    }
  }

  console.log(`\n📊 INSERTION SUMMARY:`);
  console.log(`✅ Success: ${successCount}`);
  console.log(`❌ Errors: ${errorCount}`);
  console.log(`📧 Total: ${emailTemplates.length}`);
  console.log('\n🎉 Done!');
}

insertEmailTemplates().catch(console.error);
