import { toggleDocumentCollectedAction } from "@/lib/actions";

type Doc = {
  id: number;
  name: string;
  note: string | null;
  isCollected: boolean;
};

export function DocumentChecklist({ documents }: { documents: Doc[] }) {
  return (
    <div className="space-y-2">
      {documents.map((doc) => {
        async function toggle(formData: FormData) {
          "use server";
          await toggleDocumentCollectedAction(doc.id, formData.get("isCollected") === "on");
        }

        return (
          <form key={doc.id} action={toggle} className="grid items-center gap-2 rounded border p-2 md:grid-cols-[1fr_1fr_auto]">
            <div>
              <p className="font-medium">{doc.name}</p>
              <p className="text-xs text-slate-500">{doc.note || "備考なし"}</p>
            </div>
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" name="isCollected" defaultChecked={doc.isCollected} />
              取得済み
            </label>
            <button type="submit" className="rounded border px-3 py-1 text-sm hover:bg-slate-100">
              更新
            </button>
          </form>
        );
      })}
    </div>
  );
}
