import { NextResponse } from "next/server";
import { getDocumentById, updateDocument, deleteDocument } from "@/lib/store";
import type { Document } from "@prisma/client";

function mapDoc(d: { id: string; title: string; content: string; orderNum: number; createdAt: Date; updatedAt: Date }) {
  const { orderNum, ...rest } = d;
  return { ...rest, order: orderNum };
}

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const doc = await getDocumentById(params.id);
  if (!doc) return NextResponse.json({ error: "Document not found" }, { status: 404 });
  return NextResponse.json(mapDoc(doc));
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const data: Partial<Pick<Document, "title" | "content" | "orderNum">> = {};
  if (typeof body.title === "string") data.title = body.title;
  if (typeof body.content === "string") data.content = body.content;
  if (typeof body.orderNum === "number") data.orderNum = body.orderNum;
  const doc = await updateDocument(params.id, data);
  return NextResponse.json(mapDoc(doc));
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    await deleteDocument(params.id);
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }
}
