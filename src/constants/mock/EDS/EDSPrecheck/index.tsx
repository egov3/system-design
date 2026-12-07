import type { IPrecheckListItem } from "../../../../components/Services/PrecheckList";

export const EDS_PRECHECK_CHECKS: IPrecheckListItem[] = [
  {
    title: "Наличие гражданства Республики Казахстан",
    status: "PASSED",
    statusText: "Проверка пройдена",
  },
  {
    title: "Наличие зарегистрированного номера в Базе мобильных граждан",
    status: "FAILED",
    statusText:
      "Уважаемый пользователь, у Вас нет зарегистрированного номера в Базе мобильных граждан.",
  },
];
