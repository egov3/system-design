import { render, screen } from "@testing-library/react";

import { S022OfferTable } from "~components";
import { i18n } from "~constants/i18n";
import {
  S022_OFFER_TABLE_LESSONS,
  S022_OFFER_TABLE_VACANCIES,
} from "~constants/mock/S022/S022OfferTable";

const langDic = i18n.S022OfferTable;

const getHeadTexts = () =>
  screen.getAllByRole("columnheader").map((cell) => cell.textContent);

describe("S022OfferTable", () => {
  it("(1) Should render the vacancy columns and a row per vacancy", () => {
    render(
      <S022OfferTable
        lang="kk"
        type="vacancies"
        vacancies={S022_OFFER_TABLE_VACANCIES}
        lessons={[]}
      />,
    );

    expect(getHeadTexts()).toEqual([
      langDic.organization.kk,
      langDic.salary.kk,
      langDic.educationLevel.kk,
      langDic.workConditions.kk,
      langDic.openedAt.kk,
      langDic.ageRequirement.kk,
      langDic.workNature.kk,
    ]);
    expect(screen.getAllByRole("row")).toHaveLength(
      S022_OFFER_TABLE_VACANCIES.length + 1,
    );
    expect(
      screen.getByText(S022_OFFER_TABLE_VACANCIES[4].workNature),
    ).toBeInTheDocument();
  });

  it("(2) Should render the lesson columns and the empty state without lessons", () => {
    const { rerender } = render(
      <S022OfferTable
        lang="ru"
        type="lessons"
        vacancies={S022_OFFER_TABLE_VACANCIES}
        lessons={S022_OFFER_TABLE_LESSONS}
      />,
    );

    expect(getHeadTexts()).toEqual([
      langDic.organization.ru,
      langDic.learnForm.ru,
      langDic.learnLanguage.ru,
      langDic.openedAt.ru,
    ]);

    rerender(
      <S022OfferTable
        lang="ru"
        type="lessons"
        vacancies={S022_OFFER_TABLE_VACANCIES}
        lessons={[]}
      />,
    );

    expect(screen.getByTestId("TableEmpty_DESCRIPTION")).toHaveTextContent(
      langDic.empty.ru,
    );
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});
