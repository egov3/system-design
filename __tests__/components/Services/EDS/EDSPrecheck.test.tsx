import { fireEvent, render, screen } from "@testing-library/react";

import { EDSPrecheck } from "~components";
import { i18n } from "~constants/i18n";
import { EDS_PRECHECK_CHECKS } from "~constants/mock/EDS/EDSPrecheck";

const langDic = i18n.EDSPrecheck;

describe("EDSPrecheck", () => {
  it("(1) Should render the checks and the precheck hint without the register button", () => {
    render(
      <EDSPrecheck
        lang="kk"
        checks={EDS_PRECHECK_CHECKS}
        isPhoneRegistrationAvailable={false}
        onRegisterPhoneClick={jest.fn()}
      />,
    );

    expect(screen.getAllByTestId("PrecheckList_CHECK_ITEM")).toHaveLength(2);
    expect(screen.getByTestId("StepHint_TEXT")).toHaveTextContent(
      i18n.Common.precheckHint.kk,
    );
    expect(
      screen.queryByTestId("EDSPrecheck_REGISTER_PHONE_BTN"),
    ).not.toBeInTheDocument();
  });

  it("(2) Should show the register hint and call onRegisterPhoneClick on button click", () => {
    const onRegisterPhoneClick = jest.fn();

    render(
      <EDSPrecheck
        lang="kk"
        checks={EDS_PRECHECK_CHECKS}
        isPhoneRegistrationAvailable={true}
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
