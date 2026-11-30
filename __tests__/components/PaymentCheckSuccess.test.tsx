import { render, screen } from "@testing-library/react";

import { PaymentCheckSuccess } from "~components";

describe("PaymentCheckSuccess", () => {
  it("(1) Should render the title and subtext", () => {
    render(<PaymentCheckSuccess lang="ru" />);
    expect(
      screen.getByTestId("PaymentCheckSuccess_WRAPPER"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("PaymentCheckSuccess_ICON")).toBeInTheDocument();
    expect(screen.getByTestId("Title_TITLE")).toHaveTextContent(
      "Оплата прошла успешно",
    );
    expect(screen.getByTestId("Title_SUBTEXT")).toHaveTextContent(
      "Платёж подтверждён.",
    );
  });
});
