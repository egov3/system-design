import { fireEvent, render, screen } from "@testing-library/react";

import {
  GAZ01GasEquipmentModal,
  type IGAZ01GasEquipmentModalProps,
} from "~components";

const handlers = { onChange: jest.fn(), onAdd: jest.fn(), onClose: jest.fn() };
const renderModal = (props: Partial<IGAZ01GasEquipmentModalProps>) =>
  render(
    <GAZ01GasEquipmentModal
      lang="ru"
      equipmentOptions={[{ value: "01", label: "Газовая плита" }]}
      typeOptions={[]}
      values={{ equipment: "", type: "", quantity: "", gasConsumption: "" }}
      isAddDisabled={true}
      {...handlers}
      {...props}
    />,
  );

describe("GAZ01GasEquipmentModal", () => {
  it("(1) Should pass every field change and the add click to the app", () => {
    renderModal({
      typeOptions: [{ value: "02", label: "4 конфорки" }],
      isAddDisabled: false,
    });
    const [equipment, type] = screen.getAllByTestId("SelectBoxModal_BUTTON");

    fireEvent.click(equipment);
    fireEvent.click(screen.getByText("Газовая плита"));
    fireEvent.click(type);
    fireEvent.click(screen.getByText("4 конфорки"));
    fireEvent.change(
      screen.getByTestId("GAZ01GasEquipmentModal_INPUT_QUANTITY"),
      { target: { value: "2" } },
    );
    fireEvent.change(
      screen.getByTestId("GAZ01GasEquipmentModal_INPUT_GAS_CONSUMPTION"),
      { target: { value: "1.5" } },
    );
    fireEvent.click(screen.getByTestId("GAZ01GasEquipmentModal_ADD_BTN"));

    expect(handlers.onChange.mock.calls).toEqual([
      ["equipment", "01"],
      ["type", "02"],
      ["quantity", "2"],
      ["gasConsumption", "1.5"],
    ]);
    expect(handlers.onAdd).toHaveBeenCalled();
  });
});
