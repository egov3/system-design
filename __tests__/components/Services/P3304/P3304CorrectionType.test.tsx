import { fireEvent, render, screen } from "@testing-library/react";

import { P3304CorrectionType } from "~components";
import { i18n } from "~constants/i18n";
import { P3304_CORRECTION_TYPE_MOCK } from "~constants/mock/P3304/P3304CorrectionType";

const langDic = i18n.P3304CorrectionType;

describe("P3304CorrectionType", () => {
  it("(1) Should render the checked state and pass the changes to the handlers", () => {
    const onNameChange = jest.fn();
    const onAddressChange = jest.fn();
    const onCauseChange = jest.fn();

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
    const [nameInput, addressInput] = screen.getAllByTestId("Checkbox_INPUT");

    expect(screen.getByRole("group")).toHaveAccessibleName(
      P3304_CORRECTION_TYPE_MOCK.GROUP_LABEL,
    );
    expect(nameInput).toBeChecked();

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
