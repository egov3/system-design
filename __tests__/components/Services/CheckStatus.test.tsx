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
    expect(screen.getByTestId("CheckStatus_TITLE")).toHaveTextContent(
      "Идет проверка",
    );
  });

  it("(2) Should show the success illustration instead of the ring", () => {
    render(
      <CheckStatus
        status="success"
        title="Проверка пройдена"
        description="Вы успешно прошли проверку"
      />,
    );
    expect(screen.getByTestId("CheckStatus_SUCCESS_ICON")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("(3) Should call the action from the error state", () => {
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
    fireEvent.click(screen.getByTestId("CheckStatus_ACTION"));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
