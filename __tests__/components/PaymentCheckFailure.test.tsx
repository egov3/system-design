import { fireEvent, render, screen } from "@testing-library/react";

import { PaymentCheckFailure } from "~components";

describe("PaymentCheckFailure", () => {
  it("(1) Should render the texts and call onButtonClick when the button is clicked", () => {
    const onButtonClick = jest.fn();
    render(<PaymentCheckFailure lang="ru" onButtonClick={onButtonClick} />);
    expect(screen.getByTestId("PaymentCheckFailure_ICON")).toBeInTheDocument();
    expect(screen.getByTestId("Title_TITLE")).toHaveTextContent(
      "Не удалось подтвердить оплату",
    );
    expect(screen.getByTestId("Title_SUBTEXT")).toHaveTextContent(
      "Попробуйте проверить оплату повторно.",
    );

    const button = screen.getByTestId("PaymentCheckFailure_RETRY_BTN");
    expect(button).toHaveTextContent("Вернуться к оплате");
    fireEvent.click(button);
    expect(onButtonClick).toHaveBeenCalledTimes(1);
  });
});
