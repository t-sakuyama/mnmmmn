import { NextRequest } from "next/server";
import { CaseStatus, WorkType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { STATUS_OPTIONS, WORK_TYPE_OPTIONS } from "@/lib/constants";

function toCsvCell(value: string | number | null): string {
  if (value === null) return "";
  const escaped = String(value).replaceAll('"', '""');
  return `"${escaped}"`;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const workType = searchParams.get("workType") as WorkType | null;
  const status = searchParams.get("status") as CaseStatus | null;

  const rows = await prisma.case.findMany({
    where: {
      AND: [
        q
          ? {
              OR: [
                { caseNumber: { contains: q } },
                { clientName: { contains: q } },
                { memo: { contains: q } },
              ],
            }
          : {},
        workType ? { workType } : {},
        status ? { status } : {},
      ],
    },
    orderBy: [{ dueDate: "asc" }, { id: "asc" }],
  });

  const headers = [
    "事件番号",
    "依頼者名",
    "業務区分",
    "ステータス",
    "受任日",
    "提出期限",
    "完了予定日",
    "完了日",
    "報酬額",
    "担当者",
    "メモ",
  ];

  const csvRows = rows.map((item) => {
    const workTypeLabel = WORK_TYPE_OPTIONS.find((w) => w.value === item.workType)?.label ?? item.workType;
    const statusLabel = STATUS_OPTIONS.find((s) => s.value === item.status)?.label ?? item.status;

    return [
      item.caseNumber,
      item.clientName,
      workTypeLabel,
      statusLabel,
      item.acceptedDate.toISOString().slice(0, 10),
      item.dueDate?.toISOString().slice(0, 10) ?? "",
      item.plannedCompletionDate?.toISOString().slice(0, 10) ?? "",
      item.completedDate?.toISOString().slice(0, 10) ?? "",
      item.fee,
      item.assignee ?? "",
      item.memo ?? "",
    ]
      .map((v) => toCsvCell(v))
      .join(",");
  });

  const csv = [headers.map((h) => toCsvCell(h)).join(","), ...csvRows].join("\n");
  const bom = "\uFEFF";

  return new Response(`${bom}${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="cases-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
