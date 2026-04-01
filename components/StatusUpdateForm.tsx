import { updateCaseStatusAction } from "@/lib/actions";
import { STATUS_OPTIONS } from "@/lib/constants";

export function StatusUpdateForm({ caseId, currentStatus }: { caseId: number; currentStatus: string }) {
  async function submitStatus(formData: FormData) {
    "use server";
    await updateCaseStatusAction(caseId, String(formData.get("status")));
  }

  return (
    <form action={submitStatus} className="flex items-center gap-2">
      <select name="status" defaultValue={currentStatus} className="rounded border px-2 py-1">
        {STATUS_OPTIONS.map((status) => (
          <option key={status.value} value={status.value}>
            {status.label}
          </option>
        ))}
      </select>
      <button type="submit" className="rounded border px-3 py-1 text-sm hover:bg-slate-100">
        ステータス更新
      </button>
    </form>
  );
}
