import { notFound } from "next/navigation";
import { CaseForm } from "@/components/CaseForm";
import { prisma } from "@/lib/prisma";
import { updateCaseAction } from "@/lib/actions";

function toInputDate(date: Date | null): string {
  if (!date) return "";
  return date.toISOString().slice(0, 10);
}

export default async function EditCasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const caseId = Number(id);
  if (Number.isNaN(caseId)) notFound();

  const caseItem = await prisma.case.findUnique({
    where: { id: caseId },
    include: { documentItems: { orderBy: { id: "asc" } } },
  });

  if (!caseItem) notFound();

  async function action(formData: FormData) {
    "use server";
    await updateCaseAction(caseId, formData);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">事件編集: {caseItem.caseNumber}</h2>
      <CaseForm
        mode="edit"
        submitLabel="更新する"
        action={action}
        defaultValues={{
          caseNumber: caseItem.caseNumber,
          clientName: caseItem.clientName,
          workType: caseItem.workType,
          status: caseItem.status,
          acceptedDate: toInputDate(caseItem.acceptedDate),
          dueDate: toInputDate(caseItem.dueDate),
          plannedCompletionDate: toInputDate(caseItem.plannedCompletionDate),
          completedDate: toInputDate(caseItem.completedDate),
          fee: caseItem.fee,
          assignee: caseItem.assignee,
          memo: caseItem.memo,
          documentItems: caseItem.documentItems,
        }}
      />
    </div>
  );
}
