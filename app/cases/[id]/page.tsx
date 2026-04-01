import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/format";
import { STATUS_OPTIONS, WORK_TYPE_OPTIONS } from "@/lib/constants";
import { StatusUpdateForm } from "@/components/StatusUpdateForm";
import { DeleteCaseButton } from "@/components/DeleteCaseButton";
import { DocumentChecklist } from "@/components/DocumentChecklist";

export default async function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const caseId = Number(id);

  if (Number.isNaN(caseId)) {
    notFound();
  }

  const caseItem = await prisma.case.findUnique({
    where: { id: caseId },
    include: { documentItems: { orderBy: { id: "asc" } } },
  });

  if (!caseItem) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between gap-2">
        <h2 className="text-xl font-semibold">事件詳細: {caseItem.caseNumber}</h2>
        <div className="flex gap-2">
          <Link href={`/cases/${caseItem.id}/edit`} className="rounded border px-3 py-2 text-sm hover:bg-slate-100">
            編集
          </Link>
          <DeleteCaseButton caseId={caseItem.id} />
        </div>
      </div>

      <div className="rounded border bg-white p-4">
        <div className="grid gap-3 md:grid-cols-2">
          <p><span className="font-semibold">依頼者名:</span> {caseItem.clientName}</p>
          <p><span className="font-semibold">業務区分:</span> {WORK_TYPE_OPTIONS.find((w) => w.value === caseItem.workType)?.label}</p>
          <p><span className="font-semibold">受任日:</span> {formatDate(caseItem.acceptedDate)}</p>
          <p><span className="font-semibold">提出期限:</span> {formatDate(caseItem.dueDate)}</p>
          <p><span className="font-semibold">完了予定日:</span> {formatDate(caseItem.plannedCompletionDate)}</p>
          <p><span className="font-semibold">完了日:</span> {formatDate(caseItem.completedDate)}</p>
          <p><span className="font-semibold">報酬額:</span> {formatCurrency(caseItem.fee)}</p>
          <p><span className="font-semibold">担当者:</span> {caseItem.assignee ?? "-"}</p>
        </div>

        <div className="mt-3">
          <p className="font-semibold">メモ</p>
          <p className="rounded border bg-slate-50 p-2 text-sm">{caseItem.memo || "（未記入）"}</p>
        </div>
      </div>

      <div className="rounded border bg-white p-4">
        <p className="mb-2 text-sm font-semibold">ステータス変更（現在: {STATUS_OPTIONS.find((s) => s.value === caseItem.status)?.label}）</p>
        <StatusUpdateForm caseId={caseItem.id} currentStatus={caseItem.status} />
      </div>

      <div className="rounded border bg-white p-4">
        <p className="mb-2 text-sm font-semibold">必要書類チェックリスト</p>
        <DocumentChecklist documents={caseItem.documentItems} />
      </div>
    </div>
  );
}
