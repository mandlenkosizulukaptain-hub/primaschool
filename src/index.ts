import { prisma } from "../prisma/lib/prisma";

// The practice record we will create, update and delete
const id = 10;

async function main() {
  const action = process.argv[2];
  const where = { student_id: id };

  if (action === "create") {
    console.log(
      await prisma.students.create({
        data: {
          student_id: id,
          first_name: "Practice",
          surname: "Student",
          age: 21,
          email: "practice@example.com",
        },
      })
    );
  } else if (action === "read") {
    console.table(
      await prisma.students.findMany({ orderBy: { student_id: "asc" } })
    );
  } else if (action === "update") {
    console.log(await prisma.students.update({ where, data: { age: 22 } }));
  } else if (action === "delete") {
    console.log(await prisma.students.delete({ where }));
  } else {
    console.log("Use: create, read, update or delete");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });