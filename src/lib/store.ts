import { prisma } from "./prisma";
import type { Document } from "@prisma/client";

export function getAllDocuments() {
  return prisma.document.findMany({
    select: { id: true, title: true, orderNum: true, createdAt: true, updatedAt: true },
    orderBy: { updatedAt: "desc" },
  });
}

export function getDocumentById(id: string) {
  return prisma.document.findUnique({ where: { id } });
}

export async function createDocument() {
  const max = await prisma.document.aggregate({ _max: { orderNum: true } });
  const nextOrder = (max._max.orderNum ?? 0) + 1;
  return prisma.document.create({ data: { title: "Untitled", content: "", orderNum: nextOrder } });
}

export function updateDocument(id: string, data: Partial<Pick<Document, "title" | "content" | "orderNum">>) {
  return prisma.document.update({ where: { id }, data });
}

export function deleteDocument(id: string) {
  return prisma.document.delete({ where: { id } });
}
