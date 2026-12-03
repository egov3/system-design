import { fireEvent, render, screen } from "@testing-library/react";

import { EDSRegisterPhoneHint } from "~components";
import { i18n } from "~constants/i18n";

describe("EDSRegisterPhoneHint", () => {
  it("(1) Should show the hint and call onRegisterClick on the button click", () => {
    const onRegisterClick = jest.fn();
    render(
      <EDSRegisterPhoneHint lang="kk" onRegisterClick={onRegisterClick} />,
    );

    expect(screen.getByTestId("EDSRegisterPhoneHint_TEXT")).toHaveTextContent(
      i18n.EDSRegisterPhoneHint.hint.kk,
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: i18n.EDSRegisterPhoneHint.registerButton.kk,
      }),
    );
    expect(onRegisterClick).toHaveBeenCalledTimes(1);
  });
});
