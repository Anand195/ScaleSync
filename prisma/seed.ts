import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";

async function main() {
  const adminPasswordHash = await bcrypt.hash("changeme123", 10);
  await prisma.user.upsert({
    where: { email: "admin@scalesync.ai" },
    create: {
      email: "admin@scalesync.ai",
      name: "Admin",
      role: "ADMIN",
      passwordHash: adminPasswordHash,
    },
    update: { name: "Admin" },
  });

  const course = await prisma.course.upsert({
    where: { slug: "ai-tools-for-engineers" },
    create: {
      slug: "ai-tools-for-engineers",
      title: "AI Tools for Engineers",
      description:
        "A practical, hands-on introduction to using AI tools in engineering workflows.",
      audience: "BOTH",
      published: true,
    },
    update: {},
  });

  await prisma.module.deleteMany({ where: { courseId: course.id } });

  await prisma.module.create({
      data: {
        courseId: course.id,
        title: "Prompting for engineers",
        order: 1,
        lessons: {
          create: [
            { title: "Why AI tools matter", order: 1, contentType: "TEXT", body: "An overview of where AI tools fit into a modern engineering workflow." },
            { title: "Prompting basics", order: 2, contentType: "TEXT", body: "How to write prompts that get consistent, useful output." },
            { title: "Context and system prompts", order: 3, contentType: "TEXT", body: "Structuring context so the model has what it needs." },
            { title: "Common failure modes", order: 4, contentType: "TEXT", body: "Where prompting breaks down, and how to debug it." },
          ],
        },
      },
    });
    await prisma.module.create({
      data: {
        courseId: course.id,
        title: "Retrieval-augmented workflows",
        order: 2,
        lessons: {
          create: [
            { title: "What retrieval solves", order: 1, contentType: "TEXT", body: "Why raw model knowledge isn't enough for most real tasks." },
            { title: "Chunking and embeddings", order: 2, contentType: "TEXT", body: "Turning documents into something a model can search." },
            { title: "Building a simple RAG pipeline", order: 3, contentType: "TEXT", body: "Wiring retrieval into a working AI feature." },
            { title: "Evaluating retrieval quality", order: 4, contentType: "TEXT", body: "Measuring whether retrieval is actually helping." },
            { title: "Common pitfalls", order: 5, contentType: "TEXT", body: "Where RAG pipelines silently fail." },
          ],
        },
      },
    });
    await prisma.module.create({
      data: {
        courseId: course.id,
        title: "Applied project + quiz",
        order: 3,
        lessons: {
          create: [
            { title: "Project brief", order: 1, contentType: "TEXT", body: "The applied project you'll build to close out the course." },
            { title: "Build session", order: 2, contentType: "TEXT", body: "Working time with checkpoints." },
            { title: "Final quiz", order: 3, contentType: "TEXT", body: "A short quiz covering the full course." },
          ],
        },
      },
    });

  console.log("Seed complete. Admin login: admin@scalesync.ai / changeme123");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
