import { PrismaClient, WorkType, CaseStatus } from "@prisma/client";

const prisma = new PrismaClient();

const defaultDocuments = [
  "委任状",
  "本人確認書類",
  "登記事項証明書",
  "定款",
  "住民票",
  "納税証明書",
  "残高証明書",
  "賃貸借契約書",
  "平面図",
  "その他",
];

async function main() {
  await prisma.documentItem.deleteMany();
  await prisma.case.deleteMany();

  const today = new Date();

  const samples = [
    {
      caseNumber: "A-2026-001",
      clientName: "山田建設株式会社",
      workType: WorkType.CONSTRUCTION_LICENSE,
      status: CaseStatus.IN_PROGRESS,
      acceptedDate: new Date("2026-01-15"),
      dueDate: new Date(today.getTime() - 1000 * 60 * 60 * 24 * 2),
      plannedCompletionDate: new Date("2026-04-10"),
      fee: 220000,
      assignee: "田中 行政書士",
      memo: "更新申請。添付資料の一部差し替え予定",
    },
    {
      caseNumber: "A-2026-002",
      clientName: "佐藤商店",
      workType: WorkType.SECONDHAND_DEALER,
      status: CaseStatus.WAITING_DOCUMENTS,
      acceptedDate: new Date("2026-02-10"),
      dueDate: new Date(today.getTime() + 1000 * 60 * 60 * 24 * 3),
      plannedCompletionDate: new Date("2026-04-20"),
      fee: 88000,
      assignee: "田中 行政書士",
      memo: "本人確認書類の追加提出待ち",
    },
    {
      caseNumber: "A-2026-003",
      clientName: "株式会社みらい宿",
      workType: WorkType.MINPAKU_NOTIFICATION,
      status: CaseStatus.COMPLETED,
      acceptedDate: new Date("2025-12-01"),
      dueDate: new Date("2026-01-15"),
      plannedCompletionDate: new Date("2026-01-30"),
      completedDate: new Date("2026-01-28"),
      fee: 132000,
      assignee: "田中 行政書士",
      memo: "完了済み。報告書提出済み",
    },
    {
      caseNumber: "A-2026-004",
      clientName: "高橋運輸",
      workType: WorkType.VEHICLE_REGISTRATION,
      status: CaseStatus.SUBMITTED,
      acceptedDate: new Date("2026-03-05"),
      dueDate: new Date(today.getTime() + 1000 * 60 * 60 * 24 * 9),
      plannedCompletionDate: new Date("2026-04-25"),
      fee: 55000,
      assignee: "田中 行政書士",
      memo: "提出済み。審査結果待ち",
    },
    {
      caseNumber: "A-2026-005",
      clientName: "鈴木旅館",
      workType: WorkType.HOTEL_LICENSE,
      status: CaseStatus.CORRECTION,
      acceptedDate: new Date("2026-02-01"),
      dueDate: new Date(today.getTime() + 1000 * 60 * 60 * 24 * 1),
      plannedCompletionDate: new Date("2026-04-12"),
      fee: 198000,
      assignee: "田中 行政書士",
      memo: "補正指示あり。平面図再提出",
    },
    {
      caseNumber: "A-2026-006",
      clientName: "伊藤土木",
      workType: WorkType.MANAGEMENT_REVIEW,
      status: CaseStatus.QUOTE_SENT,
      acceptedDate: new Date("2026-03-20"),
      dueDate: new Date(today.getTime() + 1000 * 60 * 60 * 24 * 20),
      plannedCompletionDate: new Date("2026-05-10"),
      fee: 165000,
      assignee: "田中 行政書士",
      memo: "見積提示後の返答待ち",
    },
  ];

  for (const sample of samples) {
    await prisma.case.create({
      data: {
        ...sample,
        documentItems: {
          create: defaultDocuments.slice(0, 5).map((name, index) => ({
            name,
            isCollected: index % 2 === 0,
            note: index === 0 ? "原本必須" : null,
          })),
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
