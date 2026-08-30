import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";

async function main() {
  const adminPasswordHash = await bcrypt.hash("changeme123", 10);
  await prisma.user.upsert({
    where: { email: "admin@scalesync.ai" },
    create: {
      email: "admin@scalesync.ai",
      name: "ScaleSync Admin",
      role: "ADMIN",
      passwordHash: adminPasswordHash,
    },
    update: {},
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

  const moduleCount = await prisma.module.count({ where: { courseId: course.id } });
  if (moduleCount === 0) {
    await prisma.module.create({
      data: {
        courseId: course.id,
        title: "Getting Started",
        order: 1,
        lessons: {
          create: [
            { title: "Why AI tools matter", order: 1, contentType: "TEXT", body: "Intro lesson." },
            { title: "Prompting basics", order: 2, contentType: "TEXT", body: "Prompting lesson." },
          ],
        },
      },
    });
  }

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
