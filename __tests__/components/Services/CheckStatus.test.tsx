import { fireEvent, render, screen } from "@testing-library/react";

import { CheckStatus } from "~components";

describe("CheckStatus", () => {
  it("(1) Should show the progress ring with its value while the check is running", () => {
    render(
      <CheckStatus
        status="loading"
        progress={40}
        title="Идет проверка"
        description="Ожидание завершения верификации"
      />,
    );
    expect(screen.getByTestId("ProgressBar_VALUE")).toHaveTextContent("40%");
    expect(screen.getByRole("status")).toHaveTextContent("Идет проверка");
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
  });

  it("(2) Should call the action from the error state", () => {
    const onClick = jest.fn();
    render(
      <CheckStatus
        status="error"
        title="Проверка не пройдена"
        description="Время сессии истекло"
        action={{ label: "Ввести код из eGov Mobile", onClick }}
      />,
    );
    expect(screen.getByTestId("CheckStatus_ERROR_ICON")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "false");
    fireEvent.click(
      screen.getByRole("button", { name: "Ввести код из eGov Mobile" }),
    );
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
