import type { IS022PreviewStepProps } from "~components";

import { S022_OFFER_TABLE_VACANCIES } from "../S022OfferTable";

export const S022_PREVIEW_STEP: Omit<
  IS022PreviewStepProps,
  "lang" | "onEditProgram" | "onEditOffer"
> = {
  iin: "123456789012",
  fullName: "Иванов Иван Иванович",
  program: "Социальные рабочие места",
  profession: "Инженер-гидролог",
  consentText:
    "Я даю согласие на сбор и обработку моих персональных данных, необходимых для направления на участие в активных мерах содействия занятости.",
  offer: {
    type: "vacancies",
    vacancies: [S022_OFFER_TABLE_VACANCIES[0]],
    lessons: [],
  },
};
