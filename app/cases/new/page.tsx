import { CaseForm } from "@/components/CaseForm";
import { createCaseAction } from "@/lib/actions";

export default function NewCasePage() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">事件新規登録</h2>
      <CaseForm mode="create" submitLabel="登録する" action={createCaseAction} />
    </div>
  );
}
