import type { IApplicationStatusDetail } from "../../../components/Services/ApplicationStatusDetails";

const requestNumber = "101000000004945";
export const statusItems: IApplicationStatusDetail[] = [
  { id: "number", label: "Номер заявки", value: requestNumber },
  { id: "recipient", label: "Получатель", value: "Иванов Иван Иванович" },
  {
    id: "waiting",
    label: "Время ожидания",
    value:
      "Со дня сдачи документов — 10 минут. При дополнительной проверке — 5 рабочих дней.",
  },
  {
    id: "provider",
    label: "Услуги оказывает",
    value: "Генеральная прокуратура Республики Казахстан",
  },
];

const documents = ["Документ заявки", "Өтінім құжаты"].map((name, index) => ({
  id: String(index),
  name: `${name} №${requestNumber}.pdf`,
  ariaLabel: `${name} №${requestNumber}.pdf`,
  fileType: "SUCCESS" as const,
}));

export const detailedStatusDocuments = documents;

const receipt = { ...documents[0], name: "Квитанция", ariaLabel: "Квитанция" };
export const paymentReceiptDocuments = [receipt];
