import { fireEvent, render, screen } from "@testing-library/react";

import { PaymentCheckFailure } from "~components";
import { i18n } from "~constants/i18n";

describe("PaymentCheckFailure", () => {
  it.each(["ru", "kk", "en"] as const)(
    "(1) Should render the texts and call onButtonClick on click (%s)",
    (lang) => {
      const onButtonClick = jest.fn();
      render(<PaymentCheckFailure lang={lang} onButtonClick={onButtonClick} />);
      expect(
        screen.getByTestId("PaymentCheckFailure_ICON"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("Title_TITLE").textContent).toBe(
        i18n.PaymentCheckFailure.Title[lang],
      );
      const subtext = screen.getByTestId("Title_SUBTEXT").textContent;
      expect(subtext).toBe(i18n.PaymentCheckFailure.Subtext[lang]);
      expect(subtext).toContain("\n");
      const button = screen.getByTestId("PaymentCheckFailure_RETRY_BTN");
      expect(button.textContent).toBe(
        i18n.PaymentCheckFailure.BackToPayment[lang],
      );
      fireEvent.click(button);
      expect(onButtonClick).toHaveBeenCalledTimes(1);
    },
  );
});
