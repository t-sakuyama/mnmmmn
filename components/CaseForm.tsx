import { DOCUMENT_TEMPLATES, STATUS_OPTIONS, WORK_TYPE_OPTIONS } from "@/lib/constants";

type DocumentInput = {
  name: string;
  note?: string | null;
  isCollected: boolean;
};

type CaseFormProps = {
  mode: "create" | "edit";
  submitLabel: string;
  action: (formData: FormData) => void;
  defaultValues?: {
    caseNumber?: string;
    clientName?: string;
    workType?: string;
    status?: string;
    acceptedDate?: string;
    dueDate?: string;
    plannedCompletionDate?: string;
    completedDate?: string;
    fee?: number;
    assignee?: string | null;
    memo?: string | null;
    documentItems?: DocumentInput[];
  };
};

export function CaseForm({ mode, submitLabel, action, defaultValues }: CaseFormProps) {
  const initialDocs =
    defaultValues?.documentItems && defaultValues.documentItems.length > 0
      ? defaultValues.documentItems
      : DOCUMENT_TEMPLATES.map((name) => ({ name, note: "", isCollected: false }));

  return (
    <form action={action} className="space-y-6 rounded-lg border bg-white p-6 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1">
          <span className="text-sm font-medium">事件番号 *</span>
          <input
            name="caseNumber"
            required
            defaultValue={defaultValues?.caseNumber}
            className="w-full rounded border px-3 py-2"
          />
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">依頼者名 *</span>
          <input
            name="clientName"
            required
            defaultValue={defaultValues?.clientName}
            className="w-full rounded border px-3 py-2"
          />
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">業務区分 *</span>
          <select name="workType" required defaultValue={defaultValues?.workType} className="w-full rounded border px-3 py-2">
            <option value="">選択してください</option>
            {WORK_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">ステータス *</span>
          <select name="status" required defaultValue={defaultValues?.status} className="w-full rounded border px-3 py-2">
            <option value="">選択してください</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">受任日 *</span>
          <input type="date" name="acceptedDate" required defaultValue={defaultValues?.acceptedDate} className="w-full rounded border px-3 py-2" />
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">提出期限</span>
          <input type="date" name="dueDate" defaultValue={defaultValues?.dueDate} className="w-full rounded border px-3 py-2" />
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">完了予定日</span>
          <input
            type="date"
            name="plannedCompletionDate"
            defaultValue={defaultValues?.plannedCompletionDate}
            className="w-full rounded border px-3 py-2"
          />
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">完了日</span>
          <input type="date" name="completedDate" defaultValue={defaultValues?.completedDate} className="w-full rounded border px-3 py-2" />
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">報酬額 *</span>
          <input type="number" name="fee" required min={0} defaultValue={defaultValues?.fee ?? 0} className="w-full rounded border px-3 py-2" />
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium">担当者</span>
          <input name="assignee" defaultValue={defaultValues?.assignee ?? ""} className="w-full rounded border px-3 py-2" />
        </label>
      </div>

      <label className="block space-y-1">
        <span className="text-sm font-medium">メモ</span>
        <textarea name="memo" rows={3} defaultValue={defaultValues?.memo ?? ""} className="w-full rounded border px-3 py-2" />
      </label>

      <div className="space-y-2">
        <p className="text-sm font-semibold">必要書類チェックリスト</p>
        <div className="space-y-2 rounded border p-3">
          {initialDocs.map((doc, index) => (
            <div key={`${doc.name}-${index}`} className="grid gap-2 md:grid-cols-[1fr_2fr_auto] md:items-center">
              <input type="text" name="docName" defaultValue={doc.name} className="rounded border px-2 py-1" />
              <input type="text" name="docNote" defaultValue={doc.note ?? ""} placeholder="備考" className="rounded border px-2 py-1" />
              <label className="inline-flex items-center gap-1 text-sm">
                <input type="checkbox" name="docCollected" value={String(index)} defaultChecked={doc.isCollected} />
                取得済
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700">
          {submitLabel}
        </button>
        {mode === "edit" ? <span className="text-sm text-slate-500">更新後は詳細画面に戻ります。</span> : null}
      </div>
    </form>
  );
}
