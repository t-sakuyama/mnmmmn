import Link from "next/link";
import { CaseStatus, WorkType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/format";
import { STATUS_OPTIONS, WORK_TYPE_OPTIONS } from "@/lib/constants";

type Props = {
  searchParams: Promise<{
    q?: string;
    workType?: string;
    status?: string;
  }>;
};

function getDueStyle(dueDate: Date | null, status: CaseStatus): string {
  if (!dueDate) return "";
  if (status === "COMPLETED" || status === "CLOSED") return "bg-emerald-50";

  const now = new Date();
  const diff = dueDate.getTime() - now.getTime();
  const day = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (day < 0) return "bg-rose-100";
  if (day <= 3) return "bg-amber-100";
  return "";
}

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const workType = params.workType as WorkType | undefined;
  const status = params.status as CaseStatus | undefined;

  const cases = await prisma.case.findMany({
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
    orderBy: [{ dueDate: "asc" }, { acceptedDate: "desc" }],
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">事件一覧</h2>
        <div className="flex gap-2">
          <Link href="/cases/new" className="rounded bg-slate-800 px-4 py-2 text-sm text-white hover:bg-slate-700">
            新規登録
          </Link>
          <a
            href={`/api/cases/export?q=${encodeURIComponent(q)}&workType=${workType ?? ""}&status=${status ?? ""}`}
            className="rounded border bg-white px-4 py-2 text-sm hover:bg-slate-100"
          >
            CSV出力
          </a>
        </div>
      </div>

      <form className="grid gap-3 rounded border bg-white p-4 md:grid-cols-4">
        <input
          name="q"
          placeholder="キーワード（事件番号・依頼者名・メモ）"
          defaultValue={q}
          className="rounded border px-3 py-2 md:col-span-2"
        />
        <select name="workType" defaultValue={workType ?? ""} className="rounded border px-3 py-2">
          <option value="">業務区分（すべて）</option>
          {WORK_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select name="status" defaultValue={status ?? ""} className="rounded border px-3 py-2">
          <option value="">ステータス（すべて）</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded bg-slate-800 px-4 py-2 text-white md:col-span-4 md:w-32">
          検索
        </button>
      </form>

      <div className="overflow-x-auto rounded border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-left">
            <tr>
              {[
                "事件番号",
                "依頼者名",
                "業務区分",
                "ステータス",
                "受任日",
                "提出期限",
                "完了予定日",
                "担当者",
                "報酬額",
              ].map((header) => (
                <th key={header} className="px-3 py-2 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cases.map((caseItem) => (
              <tr key={caseItem.id} className={`border-t hover:bg-slate-50 ${getDueStyle(caseItem.dueDate, caseItem.status)}`}>
                <td className="px-3 py-2">
                  <Link href={`/cases/${caseItem.id}`} className="text-blue-700 underline">
                    {caseItem.caseNumber}
                  </Link>
                </td>
                <td className="px-3 py-2">{caseItem.clientName}</td>
                <td className="px-3 py-2">{WORK_TYPE_OPTIONS.find((w) => w.value === caseItem.workType)?.label}</td>
                <td className="px-3 py-2">{STATUS_OPTIONS.find((s) => s.value === caseItem.status)?.label}</td>
                <td className="px-3 py-2">{formatDate(caseItem.acceptedDate)}</td>
                <td className="px-3 py-2">{formatDate(caseItem.dueDate)}</td>
                <td className="px-3 py-2">{formatDate(caseItem.plannedCompletionDate)}</td>
                <td className="px-3 py-2">{caseItem.assignee ?? "-"}</td>
                <td className="px-3 py-2">{formatCurrency(caseItem.fee)}</td>
              </tr>
            ))}
            {cases.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-3 py-6 text-center text-slate-500">
                  条件に一致する案件はありません。
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-slate-600">
        <p>色分け: 赤=期限超過 / 黄=期限3日以内 / 緑=完了・終了</p>
      </div>
    </div>
  );
}
