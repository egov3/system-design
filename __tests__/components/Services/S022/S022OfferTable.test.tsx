import { fireEvent, render, screen, waitFor } from "@testing-library/react";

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
    expect(screen.queryByTestId("S022OfferTable_HINT")).not.toBeInTheDocument();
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

  it("(3) Should check the selected vacancy and report the picked one by its radio", () => {
    const onSelect = jest.fn();
    render(
      <S022OfferTable
        lang="kk"
        type="vacancies"
        vacancies={S022_OFFER_TABLE_VACANCIES}
        lessons={[]}
        selection={{
          selectedId: S022_OFFER_TABLE_VACANCIES[0].id,
          onSelect,
        }}
      />,
    );

    const [firstRadio, secondRadio] = screen.getAllByRole("radio");
    expect(firstRadio).toBeChecked();
    expect(screen.getByTestId("S022OfferTable_HINT")).toHaveTextContent(
      langDic.hint.kk,
    );
    expect(
      screen.getByRole("radio", {
        name: S022_OFFER_TABLE_VACANCIES[1].organization,
      }),
    ).toBe(secondRadio);

    fireEvent.click(secondRadio);

    expect(onSelect).toHaveBeenCalledWith(S022_OFFER_TABLE_VACANCIES[1].id);
  });

  it("(4) Should filter the vacancies by organization and show the empty search state", async () => {
    render(
      <S022OfferTable
        lang="ru"
        type="vacancies"
        vacancies={S022_OFFER_TABLE_VACANCIES}
        lessons={[]}
        isSearchable={true}
      />,
    );
    const search = screen.getByPlaceholderText(
      i18n.SearchBar.SearchInputPlaceHolder.ru,
    );

    fireEvent.change(search, { target: { value: " юпитер" } });
    await waitFor(() => {
      expect(screen.getAllByRole("row")).toHaveLength(2);
    });

    fireEvent.change(search, { target: { value: "нет такой" } });
    expect(
      await screen.findByTestId("S022OfferTable_NOT_FOUND_TEXT"),
    ).toHaveTextContent(langDic.notFound.ru);
    expect(
      screen.getByTestId("S022OfferTable_NOT_FOUND_ICON").firstElementChild,
    ).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});
