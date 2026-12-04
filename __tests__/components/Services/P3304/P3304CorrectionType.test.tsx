import { fireEvent, render, screen } from "@testing-library/react";

import { P3304CorrectionType } from "~components";
import { i18n } from "~constants/i18n";
import { P3304_CORRECTION_TYPE_MOCK } from "~constants/mock/P3304/P3304CorrectionType";

const langDic = i18n.P3304CorrectionType;

describe("P3304CorrectionType", () => {
  it("(1) Should render the correction types and pass the user changes", () => {
    const setIsNameChecked = jest.fn();
    const setIsAddressChecked = jest.fn();
    const setCause = jest.fn();
    render(
      <P3304CorrectionType
        lang="kk"
        groupLabel={P3304_CORRECTION_TYPE_MOCK.GROUP_LABEL}
        isNameChecked={true}
        isAddressChecked={false}
        cause=""
        setIsNameChecked={setIsNameChecked}
        setIsAddressChecked={setIsAddressChecked}
        setCause={setCause}
      />,
    );
    const [nameInput, addressInput] = screen.getAllByTestId("Checkbox_INPUT");

    expect(
      screen.getByRole("group", {
        name: P3304_CORRECTION_TYPE_MOCK.GROUP_LABEL,
      }),
    ).toBeVisible();
    expect(
      screen.getAllByTestId("Checkbox_TEXT").map((text) => text.textContent),
    ).toEqual([langDic.correctName.kk, langDic.correctAddress.kk]);
    expect(nameInput).toBeChecked();

    fireEvent.click(nameInput);
    fireEvent.click(addressInput);
    fireEvent.change(screen.getByLabelText(langDic.cause.kk), {
      target: { value: P3304_CORRECTION_TYPE_MOCK.CAUSE },
    });

    expect(setIsNameChecked).toHaveBeenCalledWith(false);
    expect(setIsAddressChecked).toHaveBeenCalledWith(true);
    expect(setCause).toHaveBeenCalledWith(P3304_CORRECTION_TYPE_MOCK.CAUSE);
  });
});
