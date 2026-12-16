import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export interface EnquiryRecord {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  created_at: string;
}

export interface NewEnquiryInput {
  name: string;
  company: string;
  email: string;
  phone?: string;
  service: string;
  description: string;
}

const configuredPath = process.env.SQLITE_DB_PATH || "data/enquiries.db";
const dbPath = path.isAbsolute(configuredPath)
  ? configuredPath
  : path.join(process.cwd(), configuredPath);
const dataDir = path.dirname(dbPath);

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      service TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  dbInstance = db;
  return db;
}

export function insertEnquiry(input: NewEnquiryInput): number {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO enquiries (name, company, email, phone, service, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    input.name.trim(),
    input.company.trim(),
    input.email.trim(),
    (input.phone ?? "").trim(),
    input.service.trim(),
    input.description.trim()
  );
  return Number(result.lastInsertRowid);
}

export function listEnquiries(): EnquiryRecord[] {
  const db = getDb();
  const stmt = db.prepare(`
    SELECT id, name, company, email, phone, service, description, created_at
    FROM enquiries
    ORDER BY id DESC
  `);
  return stmt.all() as unknown as EnquiryRecord[];
}
