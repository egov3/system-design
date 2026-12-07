import type { IPrecheckListItem } from "../../../../components/Services/PrecheckList";

export const S022_PRECHECK_CHECKS: IPrecheckListItem[] = [
  {
    title: "Отсутствие необработанного запроса по услуге",
    status: "PASSED",
    statusText: "Проверка пройдена",
  },
  {
    title: "Наличие регистрации в качестве безработного",
    status: "IN_PROGRESS",
    statusText: "Выполняется проверка",
  },
];
