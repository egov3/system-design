import { fireEvent, render, screen } from "@testing-library/react";

import { Button, Tooltip } from "~baseComponents";

describe("Tooltip", () => {
  it("(1) Should describe a disabled trigger and render a decorative arrow", () => {
    const text = "Мы улучшаем поиск,\nждите в следующем релизе!";
    const trigger = <Button disabled>Поиск</Button>;
    render(<Tooltip text={text}>{trigger}</Tooltip>);

    const tooltip = screen.getByRole("tooltip");
    expect(screen.getByRole("button")).toHaveAccessibleDescription(text);
    expect(screen.getByTestId("Tooltip_WRAPPER")).toContainElement(tooltip);
    expect(tooltip.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it("(2) Should preserve an existing description and generate unique tooltip IDs", () => {
    const first = <button aria-describedby="existing">Первый</button>;
    const second = <button>Второй</button>;
    render(
      <>
        <Tooltip text="Первый">{first}</Tooltip>
        <Tooltip text="Второй">{second}</Tooltip>
      </>,
    );

    const [firstTooltip, secondTooltip] = screen.getAllByRole("tooltip");
    const [firstButton, secondButton] = screen.getAllByRole("button");
    expect(firstTooltip.id).not.toBe(secondTooltip.id);
    expect(firstButton).toHaveAttribute(
      "aria-describedby",
      `existing ${firstTooltip.id}`,
    );
    expect(secondButton).toHaveAccessibleDescription("Второй");
  });

  it("(3) Should dismiss with Escape and reopen on the next hover or focus", () => {
    const trigger = <button>Поиск</button>;
    render(<Tooltip text="Описание">{trigger}</Tooltip>);

    const wrapper = screen.getByTestId("Tooltip_WRAPPER");
    fireEvent.keyDown(document, { key: "Enter" });
    fireEvent.keyDown(document, { key: "Escape" });
    expect(wrapper).toHaveAttribute("data-dismissed", "true");

    fireEvent.mouseEnter(wrapper);
    expect(wrapper).toHaveAttribute("data-dismissed", "false");

    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.focus(screen.getByRole("button"));
    expect(wrapper).toHaveAttribute("data-dismissed", "false");
  });
});
