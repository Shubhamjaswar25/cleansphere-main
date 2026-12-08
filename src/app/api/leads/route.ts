import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const b = await req.json();
    if (!b.name || !b.email) return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    const [row] = await db.insert(leads).values({
      name: String(b.name), email: String(b.email), phone: b.phone || null, company: b.company || null,
      type: b.type || "consultation", problems: Array.isArray(b.problems) ? b.problems : [],
      tools: b.tools || null, details: b.details || null,
      preferredDate: b.date || b.preferredDate || null, preferredTime: b.time || b.preferredTime || null,
    }).returning();
    return NextResponse.json({ ok: true, id: row.id, message: "Request received. We will confirm shortly." }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: true, offline: true, message: "Request noted." }, { status: 201 });
  }
}

export async function GET() {
  try {
    const rows = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(50);
    return NextResponse.json({ count: rows.length, leads: rows });
  } catch {
    return NextResponse.json({ count: 0, leads: [] });
  }
}
