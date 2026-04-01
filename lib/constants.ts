export const WORK_TYPE_OPTIONS = [
  { value: "CONSTRUCTION_LICENSE", label: "建設業許可" },
  { value: "MANAGEMENT_REVIEW", label: "経営事項審査" },
  { value: "BID_QUALIFICATION", label: "入札参加資格" },
  { value: "SECONDHAND_DEALER", label: "古物商許可" },
  { value: "ENTERTAINMENT_LICENSE", label: "風俗営業許可" },
  { value: "HOTEL_LICENSE", label: "旅館業許可" },
  { value: "MINPAKU_NOTIFICATION", label: "住宅宿泊事業届出" },
  { value: "VEHICLE_REGISTRATION", label: "自動車登録" },
  { value: "PARKING_CERTIFICATE", label: "車庫証明" },
  { value: "OTHER", label: "その他" },
] as const;

export const STATUS_OPTIONS = [
  { value: "CONSULTING", label: "相談中" },
  { value: "QUOTE_SENT", label: "見積提示" },
  { value: "ACCEPTED", label: "受任" },
  { value: "WAITING_DOCUMENTS", label: "書類待ち" },
  { value: "IN_PROGRESS", label: "作成中" },
  { value: "SUBMITTED", label: "提出済" },
  { value: "CORRECTION", label: "補正対応中" },
  { value: "WAITING_APPROVAL", label: "許可待ち" },
  { value: "COMPLETED", label: "完了" },
  { value: "ON_HOLD", label: "保留" },
  { value: "CLOSED", label: "終了" },
] as const;

export const DOCUMENT_TEMPLATES = [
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
] as const;
