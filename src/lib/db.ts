import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";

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

const CREATE_TABLE_SQL = `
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
`;

function getTursoConfig() {
  const url =
    process.env.TURSO_DATABASE_URL ||
    process.env.LIBSQL_URL ||
    process.env.STORAGE_TURSO_DATABASE_URL ||
    "";
  const authToken =
    process.env.TURSO_AUTH_TOKEN ||
    process.env.LIBSQL_AUTH_TOKEN ||
    process.env.STORAGE_TURSO_AUTH_TOKEN ||
    undefined;
  return { url, authToken };
}

let tursoClient: Client | null = null;
let tursoReady = false;

async function getTursoClient(): Promise<Client> {
  const { url, authToken } = getTursoConfig();
  if (!tursoClient) {
    tursoClient = createClient({ url, authToken });
  }
  if (!tursoReady) {
    await tursoClient.execute(CREATE_TABLE_SQL);
    tursoReady = true;
  }
  return tursoClient;
}

// Dynamic import for node:sqlite so Vercel Node.js 18/20/22 never fails at module load
let localDb: import("node:sqlite").DatabaseSync | null = null;

async function getLocalDb() {
  if (localDb) return localDb;

  const { DatabaseSync } = await import("node:sqlite");
  const isVercel = process.env.VERCEL === "1";
  const configuredPath = process.env.SQLITE_DB_PATH || "data/enquiries.db";
  const dbPath = isVercel
    ? path.join("/tmp", "enquiries.db")
    : path.isAbsolute(configuredPath)
      ? configuredPath
      : path.join(process.cwd(), configuredPath);

  const dataDir = path.dirname(dbPath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    ${CREATE_TABLE_SQL}
  `);

  localDb = db;
  return db;
}

export async function insertEnquiry(input: NewEnquiryInput): Promise<number> {
  const args = [
    input.name.trim(),
    input.company.trim(),
    input.email.trim(),
    (input.phone ?? "").trim(),
    input.service.trim(),
    input.description.trim(),
  ];

  const { url } = getTursoConfig();
  if (url) {
    const client = await getTursoClient();
    const res = await client.execute({
      sql: `INSERT INTO enquiries (name, company, email, phone, service, description)
            VALUES (?, ?, ?, ?, ?, ?)`,
      args,
    });
    return Number(res.lastInsertRowid);
  }

  const db = await getLocalDb();
  const stmt = db.prepare(`
    INSERT INTO enquiries (name, company, email, phone, service, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(...args);
  return Number(result.lastInsertRowid);
}

export async function listEnquiries(): Promise<EnquiryRecord[]> {
  const { url } = getTursoConfig();
  if (url) {
    const client = await getTursoClient();
    const res = await client.execute(
      `SELECT id, name, company, email, phone, service, description, created_at
       FROM enquiries
       ORDER BY id DESC`
    );
    return res.rows as unknown as EnquiryRecord[];
  }

  const db = await getLocalDb();
  const stmt = db.prepare(`
    SELECT id, name, company, email, phone, service, description, created_at
    FROM enquiries
    ORDER BY id DESC
  `);
  return stmt.all() as unknown as EnquiryRecord[];
}
