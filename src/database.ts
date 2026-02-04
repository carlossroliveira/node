import knex from "knex";

export const setupKnex = knex({
  client: "sqlite3",
  connection: {
    filename: "./tmp/app.db",
  },
});
