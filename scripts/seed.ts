import "dotenv/config";
import { db, postgresClient } from "@/src/framework/db/client";
import {
  decisions,
  projects,
  requirementSources,
  requirements,
} from "@/src/framework/db/schema";

const projectId = "project_nobody_base_work";
const sourceId = "source_src_0001";

async function main() {
  await db
    .insert(projects)
    .values({
      id: projectId,
      name: "Nobody Base Work",
      slug: "nobody-base-work",
      description: "Local-first foundation project.",
    })
    .onConflictDoNothing()
    .execute();

  await db
    .insert(requirementSources)
    .values({
      id: sourceId,
      projectId,
      code: "SRC-0001",
      title: "nobody-base-work initial idea",
      sourceType: "prompt",
      content: "Initial Foundation MVP prompt.",
    })
    .onConflictDoNothing()
    .execute();

  await db
    .insert(requirements)
    .values({
      id: "requirement_req_0001",
      projectId,
      sourceId,
      code: "REQ-0001",
      title: "Foundation MVP",
      description: "Initialize local-first foundation baseline.",
      status: "accepted",
      openspecChangeId: "init-nobody-base-work-foundation",
    })
    .onConflictDoNothing()
    .execute();

  await db
    .insert(decisions)
    .values({
      id: "decision_dec_0001",
      projectId,
      code: "DEC-0001",
      title: "Architecture Boundary",
      rationale: "Use a local-first monolith foundation before expanding features.",
      impact:
        "No SaaS, microservices, real AI, or real platform publishing in Foundation MVP.",
    })
    .onConflictDoNothing()
    .execute();

  console.log("Seed completed.");
  await postgresClient.end();
}

main().catch(async (error: unknown) => {
  await postgresClient.end({ timeout: 1 }).catch(() => undefined);
  console.error(error);
  process.exit(1);
});
