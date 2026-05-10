import { NextResponse } from "next/server";
import { getAllDocuments, createDocument } from "@/lib/store";

export async function GET() {
  const docs = await getAllDocuments();
  const list = docs.map(({ id, title, orderNum, createdAt, updatedAt }) => ({
    id, title, order: orderNum, createdAt, updatedAt,
  }));
  return NextResponse.json(list);
}

export async function POST() {
  const doc = await createDocument();
  return NextResponse.json({ ...doc, order: doc.orderNum }, { status: 201 });
}
