import { z } from "zod";
import { STATUS_OPTIONS, WORK_TYPE_OPTIONS } from "@/lib/constants";

const workTypeValues = WORK_TYPE_OPTIONS.map((option) => option.value) as [string, ...string[]];
const statusValues = STATUS_OPTIONS.map((option) => option.value) as [string, ...string[]];

export const documentItemSchema = z.object({
  id: z.coerce.number().optional(),
  name: z.string().min(1, "書類名は必須です"),
  isCollected: z.coerce.boolean().default(false),
  note: z.string().optional(),
});

export const caseInputSchema = z.object({
  caseNumber: z.string().min(1, "事件番号は必須です"),
  clientName: z.string().min(1, "依頼者名は必須です"),
  workType: z.enum(workTypeValues, { message: "業務区分を選択してください" }),
  status: z.enum(statusValues, { message: "ステータスを選択してください" }),
  acceptedDate: z.coerce.date({ message: "受任日を正しく入力してください" }),
  dueDate: z.coerce.date().optional().nullable(),
  plannedCompletionDate: z.coerce.date().optional().nullable(),
  completedDate: z.coerce.date().optional().nullable(),
  fee: z.coerce.number().int().nonnegative("報酬額は0以上の数値で入力してください"),
  assignee: z.string().optional(),
  memo: z.string().optional(),
  documentItems: z.array(documentItemSchema).optional(),
});

export type CaseInput = z.infer<typeof caseInputSchema>;
