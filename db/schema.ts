import { timeStamp } from "console";
import {pgTable, serial, integer, timestamp, varchar, boolean, pgEnum} from "drizzle-orm/pg-core";
import { Varela } from "next/font/google";

export const campaignStatusEnum = pgEnum("campaign_status", [
  "Draft",
  "Active",
  "Completed",
]);

// ✅ Enum for leads
export const leadStatusEnum = pgEnum("lead_status", [
  "Pending",
  "Contacted",
  "Converted",
  "Lost",
]);

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    name: varchar("name", {length:255}).notNull(),
    email: varchar("email", {length:255}).notNull(),
    password: varchar("password", {length:255}),
    createAt: timestamp("created_at").defaultNow(),
    isDeleted: boolean("is_deleted").default(false)
});

export const campaings = pgTable("campaigns", {
    id: serial("id").primaryKey(),
    name:varchar("name", {length:255}).notNull(),
    status: campaignStatusEnum("status").default("Draft").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    userId: integer("user_id").references(()=> users.id),
    isDeleted: boolean("is_deleted").default(false)
});

export const leads = pgTable("leads", {
    id: serial("id").primaryKey(),
    name:varchar("name", {length:255}).notNull(),
    email:varchar("email", {length:255}).notNull(),
    company:varchar("company", {length:255}),
    status: leadStatusEnum("status").default("Pending").notNull(),
    lastContact: timestamp("last_contact"),
    campaignId: integer("campaing_id").references(()=> campaings.id),
    createdAt: timestamp("created_at").defaultNow(),
    isDeleted: boolean("is_deleted").default(false),
})