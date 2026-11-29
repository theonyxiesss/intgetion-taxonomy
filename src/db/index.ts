// Drizzle table definitions only: no db client, no connection.
// `moderationStatus` is deliberately not exported: the platform defines its own pgEnum with the same Postgres name.
export { skills, skillsAliases, skillSuggestions } from "./skills-schema";
