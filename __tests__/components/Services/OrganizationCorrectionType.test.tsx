import { fireEvent, render, screen } from "@testing-library/react";

import { OrganizationCorrectionType } from "~components";
import { i18n } from "~constants/i18n";
import { ORGANIZATION_CORRECTION_TYPE_MOCK } from "~constants/mock/OrganizationCorrectionType";

const langDic = i18n.OrganizationCorrectionType;

describe("OrganizationCorrectionType", () => {
  it("(1) Should render the correction types and pass the user changes", () => {
    const setIsNameChecked = jest.fn();
    const setIsAddressChecked = jest.fn();
    const setCause = jest.fn();
    render(
      <OrganizationCorrectionType
        lang="kk"
        legend={ORGANIZATION_CORRECTION_TYPE_MOCK.LEGEND}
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
      screen.getByTestId("OrganizationCorrectionType_LEGEND"),
    ).toHaveTextContent(ORGANIZATION_CORRECTION_TYPE_MOCK.LEGEND);
    expect(
      screen.getAllByTestId("Checkbox_TEXT").map((text) => text.textContent),
    ).toEqual([langDic.correctName.kk, langDic.correctAddress.kk]);
    expect(nameInput).toBeChecked();

    fireEvent.click(nameInput);
    fireEvent.click(addressInput);
    fireEvent.change(screen.getByLabelText(langDic.cause.kk), {
      target: { value: ORGANIZATION_CORRECTION_TYPE_MOCK.CAUSE },
    });

    expect(setIsNameChecked).toHaveBeenCalledWith(false);
    expect(setIsAddressChecked).toHaveBeenCalledWith(true);
    expect(setCause).toHaveBeenCalledWith(
      ORGANIZATION_CORRECTION_TYPE_MOCK.CAUSE,
    );
  });
});
