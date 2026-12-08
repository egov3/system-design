import { fireEvent, render, screen } from "@testing-library/react";

import { P3304CorrectionType } from "~components";
import { i18n } from "~constants/i18n";
import { P3304_CORRECTION_TYPE_MOCK } from "~constants/mock/P3304/P3304CorrectionType";

const langDic = i18n.P3304CorrectionType;
const onNameChange = jest.fn();
const onAddressChange = jest.fn();
const onCauseChange = jest.fn();

describe("P3304CorrectionType", () => {
  beforeEach(() => {
    render(
      <P3304CorrectionType
        lang="kk"
        groupLabel={P3304_CORRECTION_TYPE_MOCK.GROUP_LABEL}
        isNameChecked={true}
        isAddressChecked={false}
        cause=""
        onNameChange={onNameChange}
        onAddressChange={onAddressChange}
        onCauseChange={onCauseChange}
      />,
    );
  });

  it("(1) Should render the correction types with the checked state", () => {
    expect(screen.getByRole("group")).toHaveAccessibleName(
      P3304_CORRECTION_TYPE_MOCK.GROUP_LABEL,
    );
    expect(
      screen.getAllByTestId("Checkbox_TEXT").map((text) => text.textContent),
    ).toEqual([langDic.correctName.kk, langDic.correctAddress.kk]);
    expect(screen.getAllByTestId("Checkbox_INPUT")[0]).toBeChecked();
  });

  it("(2) Should pass the checkbox clicks and the cause input to the handlers", () => {
    const [nameInput, addressInput] = screen.getAllByTestId("Checkbox_INPUT");

    fireEvent.click(nameInput);
    fireEvent.click(addressInput);
    fireEvent.change(screen.getByLabelText(langDic.cause.kk), {
      target: { value: P3304_CORRECTION_TYPE_MOCK.CAUSE },
    });

    expect(onNameChange).toHaveBeenCalledWith(false);
    expect(onAddressChange).toHaveBeenCalledWith(true);
    expect(onCauseChange).toHaveBeenCalledWith(
      P3304_CORRECTION_TYPE_MOCK.CAUSE,
    );
  });
});
