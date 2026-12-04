import { render, screen } from "@testing-library/react";

import { S022Precheck } from "~components";
import { i18n } from "~constants/i18n";
import { S022_PRECHECK_CHECKS } from "~constants/mock/S022/S022Precheck";

describe("S022Precheck", () => {
  it("(1) Should render the checks and the precheck hint", () => {
    render(<S022Precheck lang="kk" checks={S022_PRECHECK_CHECKS} />);

    expect(screen.getAllByTestId("PrecheckList_CHECK_ITEM")).toHaveLength(2);
    expect(screen.getByTestId("StepHint_TEXT")).toHaveTextContent(
      i18n.Common.precheckHint.kk,
    );
  });
});
