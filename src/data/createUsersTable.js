import pool from "../config/db.js";

const createUsersTable = async () => {
  const queryOperation =
    "CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY, username VARCHAR(50) NOT NULL, email VARCHAR(50) UNIQUE NOT NULL, created_at TIMESTAMP DEFAULT NOW())";

  try {
    await pool.query(queryOperation);
    console.log(
      "Table - users created successfully if it didn't existed earlier!"
    );
  } catch (error) {
    console.log("Error occurred while creating users table: ", error.message);
  }
};

export default createUsersTable;
