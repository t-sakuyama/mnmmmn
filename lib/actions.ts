"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { caseInputSchema } from "@/lib/caseValidation";

function parseOptionalDate(value: FormDataEntryValue | null): Date | null {
  if (!value || String(value).trim() === "") return null;
  const parsed = new Date(String(value));
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function parseDocumentItems(formData: FormData) {
  const names = formData.getAll("docName");
  const notes = formData.getAll("docNote");
  const checks = new Set(formData.getAll("docCollected"));

  return names
    .map((name, index) => {
      const text = String(name).trim();
      if (!text) return null;
      return {
        name: text,
        note: String(notes[index] ?? "").trim() || undefined,
        isCollected: checks.has(String(index)),
      };
    })
    .filter((item): item is { name: string; note?: string; isCollected: boolean } => item !== null);
}

export async function createCaseAction(formData: FormData) {
  const parsed = caseInputSchema.safeParse({
    caseNumber: formData.get("caseNumber"),
    clientName: formData.get("clientName"),
    workType: formData.get("workType"),
    status: formData.get("status"),
    acceptedDate: formData.get("acceptedDate"),
    dueDate: parseOptionalDate(formData.get("dueDate")),
    plannedCompletionDate: parseOptionalDate(formData.get("plannedCompletionDate")),
    completedDate: parseOptionalDate(formData.get("completedDate")),
    fee: formData.get("fee"),
    assignee: formData.get("assignee") || "",
    memo: formData.get("memo") || "",
    documentItems: parseDocumentItems(formData),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "入力値が不正です");
  }

  const data = parsed.data;

  await prisma.case.create({
    data: {
      caseNumber: data.caseNumber,
      clientName: data.clientName,
      workType: data.workType as never,
      status: data.status as never,
      acceptedDate: data.acceptedDate,
      dueDate: data.dueDate,
      plannedCompletionDate: data.plannedCompletionDate,
      completedDate: data.completedDate,
      fee: data.fee,
      assignee: data.assignee || null,
      memo: data.memo || null,
      documentItems: {
        create: (data.documentItems ?? []).map((item) => ({
          name: item.name,
          isCollected: item.isCollected,
          note: item.note || null,
        })),
      },
    },
  });

  revalidatePath("/");
  redirect("/");
}

export async function updateCaseAction(caseId: number, formData: FormData) {
  const parsed = caseInputSchema.safeParse({
    caseNumber: formData.get("caseNumber"),
    clientName: formData.get("clientName"),
    workType: formData.get("workType"),
    status: formData.get("status"),
    acceptedDate: formData.get("acceptedDate"),
    dueDate: parseOptionalDate(formData.get("dueDate")),
    plannedCompletionDate: parseOptionalDate(formData.get("plannedCompletionDate")),
    completedDate: parseOptionalDate(formData.get("completedDate")),
    fee: formData.get("fee"),
    assignee: formData.get("assignee") || "",
    memo: formData.get("memo") || "",
    documentItems: parseDocumentItems(formData),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "入力値が不正です");
  }

  const data = parsed.data;

  await prisma.case.update({
    where: { id: caseId },
    data: {
      caseNumber: data.caseNumber,
      clientName: data.clientName,
      workType: data.workType as never,
      status: data.status as never,
      acceptedDate: data.acceptedDate,
      dueDate: data.dueDate,
      plannedCompletionDate: data.plannedCompletionDate,
      completedDate: data.completedDate,
      fee: data.fee,
      assignee: data.assignee || null,
      memo: data.memo || null,
    },
  });

  await prisma.documentItem.deleteMany({ where: { caseId } });
  const documents = data.documentItems ?? [];
  if (documents.length > 0) {
    await prisma.documentItem.createMany({
      data: documents.map((item) => ({
        caseId,
        name: item.name,
        isCollected: item.isCollected,
        note: item.note || null,
      })),
    });
  }

  revalidatePath("/");
  revalidatePath(`/cases/${caseId}`);
  redirect(`/cases/${caseId}`);
}

export async function deleteCaseAction(caseId: number) {
  await prisma.case.delete({ where: { id: caseId } });
  revalidatePath("/");
  redirect("/");
}

export async function updateCaseStatusAction(caseId: number, status: string) {
  await prisma.case.update({
    where: { id: caseId },
    data: { status: status as never },
  });

  revalidatePath("/");
  revalidatePath(`/cases/${caseId}`);
}

export async function toggleDocumentCollectedAction(documentId: number, value: boolean) {
  const doc = await prisma.documentItem.update({
    where: { id: documentId },
    data: { isCollected: value },
    include: { case: true },
  });

  revalidatePath("/");
  revalidatePath(`/cases/${doc.caseId}`);
}
