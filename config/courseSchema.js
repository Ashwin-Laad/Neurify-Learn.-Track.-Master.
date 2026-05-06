import { integer, pgTable, text, boolean } from "drizzle-orm/pg-core";
import { usersTable } from "./schema";
import { jsonb, json,serial } from "drizzle-orm/pg-core";
import { varchar } from "drizzle-orm/pg-core";

export const coursesTable = pgTable("courses", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
//to send from ui itself to edit the course
 imageURL:varchar(),

  userEmail: text()
    .notNull()
    .references(() => usersTable.email),
   cid: text(),

  title: text().notNull(),

  description: text(),

  chapters: integer().notNull().default(1),

  includeVideo: boolean().notNull().default(false),

  difficulty: text().notNull(),

  categories: text(),

  courseJson: jsonb(),

  createdAt: text().notNull(),

  courseContent: json()
});

export const enrollCoursesTable = pgTable("enroll_courses", {
  id: serial("id").primaryKey(),

  courseId: text("course_id")
    .notNull()
    .references(() => coursesTable.cid),

  userEmail: text("user_email").notNull(),

  completedChapters: json() //allows you to store any kind of object be it array , object , number etc and also retrieved like that so arr retreived as arr
  
});