import { fireEvent, render, screen } from "@testing-library/react";

import { DropdownMenuAction } from "~baseComponents";

const onEdit = jest.fn();
const renderAction = (disabled?: boolean) => (
  <DropdownMenuAction
    icon={<svg />}
    ariaLabel="Действия"
    items={[{ icon: <svg />, text: "Редактировать", onClick: onEdit }]}
    disabled={disabled}
  />
);
const getButton = () => screen.getByRole("button", { name: "Действия" });
const getItem = () => screen.getByRole("button", { name: "Редактировать" });
const queryItem = () => screen.queryByRole("button", { name: "Редактировать" });

describe("DropdownMenuAction", () => {
  it("(1) Should toggle the menu and close it after an item click", () => {
    render(renderAction());
    fireEvent.click(getButton());
    expect(getButton()).toHaveAttribute(
      "aria-controls",
      getItem().closest("[id]")?.id,
    );
    fireEvent.click(getButton());
    expect(queryItem()).not.toBeInTheDocument();
    expect(getButton()).not.toHaveAttribute("aria-controls");

    fireEvent.click(getButton());
    fireEvent.click(getItem());
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(queryItem()).not.toBeInTheDocument();
    expect(getButton()).toHaveFocus();
  });

  it("(2) Should close on outside mousedown and Escape only", () => {
    render(renderAction());
    fireEvent.click(getButton());
    fireEvent.mouseDown(getItem());
    fireEvent.keyDown(getItem(), { key: "Enter" });
    expect(queryItem()).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(queryItem()).not.toBeInTheDocument();

    fireEvent.click(getButton());
    fireEvent.keyDown(document, { key: "Escape" });
    expect(queryItem()).not.toBeInTheDocument();
    expect(getButton()).not.toHaveFocus();

    fireEvent.click(getButton());
    getItem().focus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(queryItem()).not.toBeInTheDocument();
    expect(getButton()).toHaveFocus();
  });

  it("(3) Should close when focus leaves the component", () => {
    render(renderAction());
    fireEvent.click(getButton());
    fireEvent.blur(getItem(), { relatedTarget: getButton() });
    fireEvent.blur(getItem(), { relatedTarget: null });
    expect(queryItem()).toBeInTheDocument();

    fireEvent.blur(getItem(), { relatedTarget: document.body });
    expect(queryItem()).not.toBeInTheDocument();
  });

  it("(4) Should close the open menu when it becomes disabled", () => {
    const { rerender } = render(renderAction());
    fireEvent.click(getButton());
    rerender(renderAction(true));

    expect(queryItem()).not.toBeInTheDocument();
    expect(getButton()).toHaveAttribute("aria-expanded", "false");
  });
});
