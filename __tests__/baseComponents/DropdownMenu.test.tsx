import { EditIcon } from "@egov3/graphics/General/Edit";
import { TrashIcon } from "@egov3/graphics/General/Trash";
import { fireEvent, render, screen } from "@testing-library/react";

import { DropdownMenu } from "~baseComponents";

describe("DropdownMenu", () => {
  it("(1) Should call onClick of an item and skip a disabled one", () => {
    const onEdit = jest.fn();
    const onDelete = jest.fn();
    render(
      <DropdownMenu
        items={[
          { icon: <EditIcon />, text: "Редактировать", onClick: onEdit },
          {
            icon: <TrashIcon />,
            text: "Удалить",
            onClick: onDelete,
            disabled: true,
          },
        ]}
      />,
    );
    const deleteItem = screen.getByRole("button", { name: "Удалить" });

    fireEvent.click(screen.getByRole("button", { name: "Редактировать" }));
    fireEvent.click(deleteItem);

    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(deleteItem).toBeDisabled();
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("(2) Should render nothing without items", () => {
    const { container } = render(<DropdownMenu items={[]} />);

    expect(container).toBeEmptyDOMElement();
  });
});
