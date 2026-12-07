import { prisma } from "./prisma/lib/prisma";

// The practice record we will create, update and delete
const id = 10;

async function createStudent() {
  return prisma.students.create({
    data: {
      student_id: id,
      first_name: "Practice",
      surname: "Student",
      age: 21,
      email: "practice@example.com",
    },
  });
}

async function readStudents() {
  return prisma.students.findMany({
    orderBy: { student_id: "asc" },
  });
}

async function updateStudent() {
  return prisma.students.update({
    where: { student_id: id },
    data: { age: 22 },
  });
}

async function deleteStudent() {
  return prisma.students.delete({
    where: { student_id: id },
  });
}

async function main() {
  const action = process.argv[2]; // the word typed after crud.ts

  if (action === "create") console.log(await createStudent());
  else if (action === "read") console.table(await readStudents());
  else if (action === "update") console.log(await updateStudent());
  else if (action === "delete") console.log(await deleteStudent());
  else console.log("Use: create, read, update or delete");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });