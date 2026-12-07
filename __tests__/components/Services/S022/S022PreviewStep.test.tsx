import { fireEvent, render, screen, within } from "@testing-library/react";

import { S022PreviewStep } from "~components";
import { i18n } from "~constants/i18n";
import { S022_PREVIEW_STEP } from "~constants/mock/S022/S022PreviewStep";

const langDic = i18n.S022PreviewStep;

const renderPreviewStep = () => {
  const onEditProgram = jest.fn();
  const onEditOffer = jest.fn();
  render(
    <S022PreviewStep
      lang="ru"
      {...S022_PREVIEW_STEP}
      onEditProgram={onEditProgram}
      onEditOffer={onEditOffer}
    />,
  );

  return { onEditProgram, onEditOffer };
};

describe("S022PreviewStep", () => {
  it("(1) Should render the applicant, the program and the profession in disabled fields", () => {
    renderPreviewStep();

    expect(
      screen
        .getAllByTestId("SectionTitle_TEXT")
        .map((title) => title.textContent),
    ).toEqual([
      langDic.applicantSection.ru,
      langDic.programSection.ru,
      langDic.offerSection.ru,
    ]);
    expect(screen.getByLabelText(langDic.iin.ru)).toHaveValue(
      S022_PREVIEW_STEP.iin,
    );
    expect(screen.getByLabelText(langDic.fullName.ru)).toBeDisabled();
    expect(screen.getByLabelText(langDic.program.ru)).toHaveValue(
      S022_PREVIEW_STEP.program,
    );
    expect(screen.getByLabelText(langDic.profession.ru)).toHaveValue(
      S022_PREVIEW_STEP.profession,
    );
  });

  it("(2) Should show the accepted consent as disabled and open its text by the link", () => {
    renderPreviewStep();
    const consentInput = screen.getByTestId("Checkbox_INPUT");

    expect(consentInput).toBeChecked();
    expect(consentInput).toBeDisabled();
    fireEvent.click(screen.getByTestId("Checkbox_ACTION"));

    expect(screen.getByTestId("ConsentCheckbox_MODAL_TEXT")).toHaveTextContent(
      S022_PREVIEW_STEP.consentText,
    );
  });

  it("(3) Should show the selected offer without the selection, the search and the hint", () => {
    renderPreviewStep();
    const offerTable = screen.getByTestId("S022OfferTable_WRAPPER");

    expect(within(offerTable).getAllByRole("row")).toHaveLength(2);
    expect(within(offerTable).queryByRole("radio")).not.toBeInTheDocument();
    expect(screen.queryByTestId("S022OfferTable_HINT")).not.toBeInTheDocument();
  });

  it("(4) Should call the edit handlers of the program and the offer", () => {
    const { onEditProgram, onEditOffer } = renderPreviewStep();
    const [programEdit, offerEdit] = screen.getAllByTestId(
      "PreviewSection_EDIT_BTN",
    );

    fireEvent.click(programEdit);
    fireEvent.click(offerEdit);

    expect(onEditProgram).toHaveBeenCalledTimes(1);
    expect(onEditOffer).toHaveBeenCalledTimes(1);
  });
});
