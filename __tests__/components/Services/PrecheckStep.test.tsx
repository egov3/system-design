import { render, screen } from "@testing-library/react";

import { PrecheckStep } from "~components";
import { i18n } from "~constants/i18n";
import { PRECHECK_STEP_CHECKS } from "~constants/mock/PrecheckStep";

describe("PrecheckStep", () => {
  it("(1) Should render the checks, the action and the precheck hint", () => {
    render(
      <PrecheckStep
        lang="kk"
        checks={PRECHECK_STEP_CHECKS}
        action={<button type="button">Действие</button>}
      />,
    );

    expect(screen.getAllByTestId("PrecheckList_CHECK_ITEM")).toHaveLength(2);
    expect(screen.getByRole("button")).toHaveTextContent("Действие");
    expect(screen.getByTestId("StepHint_TEXT")).toHaveTextContent(
      i18n.Common.precheckHint.kk,
    );
  });
});
