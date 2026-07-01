import "dotenv/config";
import { db } from "@/src/framework/db/client";
import {
  decisions,
  projects,
  requirementSources,
  requirements,
} from "@/src/framework/db/schema";

const projectId = "project_nobody_base_work";
const sourceId = "source_src_0001";

db.insert(projects)
  .values({
    id: projectId,
    name: "Nobody Base Work",
    slug: "nobody-base-work",
    description: "Local-first foundation project.",
  })
  .onConflictDoNothing()
  .run();

db.insert(requirementSources)
  .values({
    id: sourceId,
    projectId,
    code: "SRC-0001",
    title: "nobody-base-work initial idea",
    sourceType: "prompt",
    content: "Initial Foundation MVP prompt.",
  })
  .onConflictDoNothing()
  .run();

db.insert(requirements)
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
  .run();

db.insert(decisions)
  .values({
    id: "decision_dec_0001",
    projectId,
    code: "DEC-0001",
    title: "Architecture Boundary",
    rationale: "Use a local-first monolith foundation before expanding features.",
    impact: "No SaaS, microservices, real AI, or real platform publishing in Foundation MVP.",
  })
  .onConflictDoNothing()
  .run();

console.log("Seed completed.");
