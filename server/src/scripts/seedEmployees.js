import "dotenv/config";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import connectDB from "../config/db.js";
import Employee from "../models/employee.model.js";

const TOTAL_EMPLOYEES = 10000;
const BATCH_SIZE = 1000;

const departments = [
  "Engineering",
  "HR",
  "Finance",
  "Marketing",
  "Sales",
  "Operations",
];

const statuses = Employee.schema.path("status").enumValues;

const generateEmployee = (index) => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    employeeId: `SEED${String(index).padStart(5, "0")}`,
    firstName,
    lastName,
    email: `seed.employee${index}@example.com`,
    department: faker.helpers.arrayElement(departments),
    designation: faker.person.jobTitle(),
    salary: faker.number.int({
      min: 25000,
      max: 200000,
    }),
    joiningDate: faker.date.past({ years: 5 }),
    status: faker.helpers.arrayElement(statuses),
    isDeleted: false,
    deletedAt: null,
  };
};
const seedEmployees = async () => {
  await connectDB();

  try {
    const existingCount = await Employee.countDocuments({
      employeeId: { $regex: "^SEED" },
    });

    if (existingCount > 0) {
      console.log("Seed employees already exist.");
      return;
    }

    for (let i = 0; i < TOTAL_EMPLOYEES; i += BATCH_SIZE) {
      const employees = [];

      const end = Math.min(i + BATCH_SIZE, TOTAL_EMPLOYEES);

      for (let j = i + 1; j <= end; j++) {
        employees.push(generateEmployee(j));
      }

      await Employee.insertMany(employees);

      console.log(`Inserted ${end}/${TOTAL_EMPLOYEES} employees`);
    }

    console.log("Employee seeding completed successfully.");
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
};

await seedEmployees();