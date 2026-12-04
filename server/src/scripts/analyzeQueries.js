import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Employee from "../models/employee.model.js";

await connectDB();

try {
  await Employee.createIndexes();

  const filter = {
    department: "Engineering",
  };

  // 1. Single-field index
  const withIndex = await Employee.find(filter)
    .hint({ department: 1 })
    .explain("executionStats");

  // 2. Without index
  const withoutIndex = await Employee.find(filter)
    .hint({ $natural: 1 })
    .explain("executionStats");

  // 3. Covered query
  const coveredQuery = await Employee.find(filter)
    .select("department -_id")
    .hint({ department: 1 })
    .explain("executionStats");

  const compoundFilter = {
    department: "Engineering",
    status: "Active",
    isDeleted: false,
  };

  // 4. Before compound index
  const beforeCompoundIndex = await Employee.find(compoundFilter)
    .hint({ department: 1 })
    .explain("executionStats");

  // 5. With compound index
  const withCompoundIndex = await Employee.find(compoundFilter)
    .hint({
      isDeleted: 1,
      department: 1,
      status: 1,
    })
    .explain("executionStats");

  const summarize = (result) => {
    const stats = result.executionStats;

    return {
      returned: stats.nReturned,
      docsExamined: stats.totalDocsExamined,
      keysExamined: stats.totalKeysExamined,
      timeMs: stats.executionTimeMillis,
    };
  };

  console.table({
    "Without Index": summarize(withoutIndex),
    "Single Index": summarize(withIndex),
    "Covered Query": summarize(coveredQuery),
    "Before Compound Index": summarize(beforeCompoundIndex),
    "With Compound Index": summarize(withCompoundIndex),
  });
} finally {
  await mongoose.disconnect();
}