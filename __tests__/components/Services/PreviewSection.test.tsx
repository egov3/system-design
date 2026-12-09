import { fireEvent, render, screen } from "@testing-library/react";

import { PreviewSection } from "~components";
import { i18n } from "~constants/i18n";

const langDic = i18n.PreviewSection;

describe("PreviewSection", () => {
  it("(1) Should render the title and the content without the edit row", () => {
    render(
      <PreviewSection lang="ru" label="Данные заявителя">
        <span data-testid="PreviewSectionTest_CONTENT" />
      </PreviewSection>,
    );

    expect(screen.getByTestId("SectionTitle_TEXT")).toHaveTextContent(
      "Данные заявителя",
    );
    expect(
      screen.getByTestId("PreviewSectionTest_CONTENT"),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("PreviewSection_EDIT")).not.toBeInTheDocument();
  });

  it("(2) Should render the edit hint and call onEdit by the edit button", () => {
    const onEdit = jest.fn();
    render(
      <PreviewSection lang="kk" label="Данные заявителя" onEdit={onEdit}>
        <span />
      </PreviewSection>,
    );

    expect(screen.getByTestId("PreviewSection_EDIT_HINT")).toHaveTextContent(
      langDic.editHint.kk,
    );
    fireEvent.click(screen.getByTestId("PreviewSection_EDIT_BTN"));

    expect(onEdit).toHaveBeenCalledTimes(1);
  });
});
