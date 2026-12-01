import { render, screen } from "@testing-library/react";

import { PaymentCheckSuccess } from "~components";
import { i18n } from "~constants/i18n";

describe("PaymentCheckSuccess", () => {
  it.each(["ru", "kk", "en"] as const)(
    "(1) Should render the icon, title and subtext (%s)",
    (lang) => {
      render(<PaymentCheckSuccess lang={lang} />);
      expect(
        screen.getByTestId("PaymentCheckSuccess_ICON"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("Title_TITLE").textContent).toBe(
        i18n.PaymentCheckSuccess.Title[lang],
      );
      expect(screen.getByTestId("Title_SUBTEXT").textContent).toBe(
        i18n.PaymentCheckSuccess.Subtext[lang],
      );
    },
  );
});
