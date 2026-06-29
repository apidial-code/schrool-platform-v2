/**
 * Email Sequences Seed
 * Populates database with email campaigns and 7-email sequence templates
 */

import { emailSequences } from "../emailTemplates";
import { getDb } from "../db";
import { emailCampaigns, emailSequences as emailSequencesTable } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export async function seedEmailSequences() {
  const db = await getDb();
  if (!db) {
    console.error("Database not available");
    return { success: false, error: "Database not available" };
  }

  try {
    console.log("[Seed] Starting email sequences seed...");

    // Check if enrollment campaign already exists
    const existingCampaign = await db
      .select()
      .from(emailCampaigns)
      .where(eq(emailCampaigns.triggerEvent, "enrollment_completed"));

    let campaignId: number;

    if (existingCampaign.length > 0) {
      console.log("[Seed] Enrollment campaign already exists, using existing ID");
      campaignId = existingCampaign[0].id;

      // Delete existing sequences to avoid duplicates
      const existingSequences = await db
        .select()
        .from(emailSequencesTable)
        .where(eq(emailSequencesTable.campaignId, campaignId));

      if (existingSequences.length > 0) {
        console.log(
          `[Seed] Deleting ${existingSequences.length} existing sequences...`
        );
        for (const seq of existingSequences) {
          await db
            .delete(emailSequencesTable)
            .where(eq(emailSequencesTable.id, seq.id));
        }
      }
    } else {
      // Create new campaign
      console.log("[Seed] Creating new enrollment campaign...");
      const result = await db.insert(emailCampaigns).values({
        name: "Student Enrollment & Onboarding",
        description: "7-email sequence for new student enrollment and engagement",
        triggerEvent: "enrollment_completed",
        enabled: 1,
      });

      // Get the inserted campaign ID
      const insertedCampaign = await db
        .select()
        .from(emailCampaigns)
        .where(eq(emailCampaigns.triggerEvent, "enrollment_completed"));

      if (insertedCampaign.length === 0) {
        throw new Error("Failed to create email campaign");
      }

      campaignId = insertedCampaign[0].id;
      console.log(`[Seed] Created campaign with ID: ${campaignId}`);
    }

    // Insert all 7 email sequences
    console.log("[Seed] Inserting 7 email sequences...");
    let insertedCount = 0;

    for (const template of emailSequences) {
      try {
        await db.insert(emailSequencesTable).values({
          campaignId,
          sequenceOrder: template.sequenceOrder,
          delayDays: template.delayDays,
          subject: template.subject,
          bodyHtml: template.bodyHtml,
          bodyText: template.bodyText,
          enabled: 1,
        });

        insertedCount++;
        console.log(
          `[Seed] ✅ Inserted Email ${template.sequenceOrder}: "${template.subject.substring(0, 50)}..."`
        );
      } catch (error) {
        console.error(
          `[Seed] ❌ Error inserting email sequence ${template.sequenceOrder}:`,
          error
        );
      }
    }

    console.log(`[Seed] ✅ Email sequences seed completed! (${insertedCount}/7 inserted)`);

    return {
      success: true,
      campaignId,
      sequencesInserted: insertedCount,
      message: `Successfully seeded ${insertedCount} email sequences`,
    };
  } catch (error) {
    console.error("[Seed] Error seeding email sequences:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

// Run seed if this file is executed directly
const isMainModule = import.meta.url === `file://${process.argv[1]}`;
if (isMainModule) {
  seedEmailSequences()
    .then((result) => {
      console.log("\n[Seed] Final Result:", result);
      process.exit(result.success ? 0 : 1);
    })
    .catch((error) => {
      console.error("[Seed] Fatal error:", error);
      process.exit(1);
    });
}
