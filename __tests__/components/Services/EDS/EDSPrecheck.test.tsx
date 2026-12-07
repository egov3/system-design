import { fireEvent, render, screen } from "@testing-library/react";

import { EDSPrecheck } from "~components";
import { i18n } from "~constants/i18n";
import { EDS_PRECHECK_CHECKS } from "~constants/mock/EDS/EDSPrecheck";

const langDic = i18n.EDSPrecheck;

describe("EDSPrecheck", () => {
  it("(1) Should show the register hint and call onRegisterPhoneClick on button click", () => {
    const onRegisterPhoneClick = jest.fn();

    render(
      <EDSPrecheck
        lang="kk"
        checks={EDS_PRECHECK_CHECKS}
        onRegisterPhoneClick={onRegisterPhoneClick}
      />,
    );

    expect(screen.getAllByTestId("StepHint_TEXT")[0]).toHaveTextContent(
      langDic.registerPhoneHint.kk,
    );

    fireEvent.click(screen.getByTestId("EDSPrecheck_REGISTER_PHONE_BTN"));

    expect(onRegisterPhoneClick).toHaveBeenCalledTimes(1);
  });
});
