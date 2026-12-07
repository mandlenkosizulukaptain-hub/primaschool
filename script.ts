import { prisma } from "./prisma/lib/prisma";

async function main() {
  const students = await prisma.students.findMany();
  console.log(students);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
