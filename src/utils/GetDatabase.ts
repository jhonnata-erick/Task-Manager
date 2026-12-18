import { databaseSchema, type Database } from "../types/workspace";

export default function getDBfromLocalStorage(): Database | undefined {
  try {
    const rawDB = localStorage.getItem("workspaces");
    if (!rawDB) return;
    const storage = JSON.parse(rawDB);
    const database_ = databaseSchema.parse(storage);
    return database_;
  } catch (error) {
    console.log(error);
    return;
  }
}
