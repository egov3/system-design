import { fireEvent, render, screen } from "@testing-library/react";

import { Button, Tooltip } from "~baseComponents";

describe("Tooltip", () => {
  it("(1) Should describe triggers and dismiss on Escape until hover or focus", () => {
    const trigger = <button>Поиск</button>;
    const disabledTrigger = (
      <Button disabled aria-describedby="existing">
        Другое
      </Button>
    );
    render(
      <>
        <Tooltip text="Описание">{trigger}</Tooltip>
        <Tooltip text="Подсказка">{disabledTrigger}</Tooltip>
      </>,
    );

    const [button, disabledButton] = screen.getAllByRole("button");
    const tooltip = screen.getAllByRole("tooltip")[1];
    expect(button).toHaveAccessibleDescription("Описание");
    expect(disabledButton).toHaveAttribute(
      "aria-describedby",
      `existing ${tooltip.id}`,
    );

    const wrapper = screen.getAllByTestId("Tooltip_WRAPPER")[0];
    fireEvent.keyDown(document, { key: "Enter" });
    fireEvent.keyDown(document, { key: "Escape" });
    expect(wrapper).toHaveAttribute("data-dismissed", "true");

    fireEvent.mouseEnter(wrapper);
    expect(wrapper).toHaveAttribute("data-dismissed", "false");

    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.focus(button);
    expect(wrapper).toHaveAttribute("data-dismissed", "false");
  });
});
