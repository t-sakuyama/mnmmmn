import { deleteCaseAction } from "@/lib/actions";

export function DeleteCaseButton({ caseId }: { caseId: number }) {
  async function remove() {
    "use server";
    await deleteCaseAction(caseId);
  }

  return (
    <form action={remove}>
      <button type="submit" className="rounded bg-rose-600 px-3 py-2 text-sm text-white hover:bg-rose-500">
        削除
      </button>
    </form>
  );
}
