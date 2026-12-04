import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import {
  GAZ01GasEquipmentModal,
  type IGAZ01GasEquipmentValues,
} from "../../../../components/Services/GAZ01/GAZ01GasEquipmentModal";

const EQUIPMENT_OPTIONS = [
  { value: "01", label: "Газовая плита" },
  {
    value: "02",
    label: "Газовый котёл (отопление и колонка газовая водонагревательная)",
  },
  { value: "03", label: "Газовый котёл (отопление)" },
  { value: "04", label: "Газовый котёл (колонка газовая водонагревательная)" },
  { value: "05", label: "Баня" },
  { value: "06", label: "Другое" },
];

const toDecimal = (value: string) => {
  const digitsAndDots = value.replaceAll(",", ".").replace(/[^\d.]/g, "");
  const [whole, ...fraction] = digitsAndDots.split(".");
  return fraction.length ? `${whole}.${fraction.join("")}` : whole;
};

const filterNumericValue = (
  field: keyof IGAZ01GasEquipmentValues,
  value: string,
) => {
  if (field === "quantity") return value.replace(/\D/g, "");
  if (field === "gasConsumption") return toDecimal(value);
  return value;
};

const meta = {
  title: "Components/Services/GAZ01/GAZ01GasEquipmentModal",
  component: GAZ01GasEquipmentModal,
  parameters: { docs: { story: { inline: false, iframeHeight: 640 } } },
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    typeOptions: { control: false },
    values: { control: false },
    isAddDisabled: { control: false },
    onChange: { table: { disable: true } },
    onAdd: { table: { disable: true } },
    onClose: { table: { disable: true } },
  },
  args: {
    lang: "ru",
    equipmentOptions: EQUIPMENT_OPTIONS,
    typeOptions: [
      { value: "01", label: "2 конфорки" },
      { value: "02", label: "4 конфорки" },
      { value: "03", label: "5 конфорок" },
    ],
    values: { equipment: "", type: "", quantity: "", gasConsumption: "" },
    isAddDisabled: true,
    onChange: fn(),
    onAdd: fn(),
    onClose: fn(),
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    return (
      <GAZ01GasEquipmentModal
        {...args}
        typeOptions={args.values.equipment ? args.typeOptions : []}
        isAddDisabled={Object.values(args.values).some((value) => !value)}
        onChange={(field, value) => {
          args.onChange(field, value);
          updateArgs({
            values: {
              ...args.values,
              [field]: filterNumericValue(field, value),
              ...(field === "equipment" && { type: "" }),
            },
          });
        }}
      />
    );
  },
} satisfies Meta<typeof GAZ01GasEquipmentModal>;

export default meta;

export const Default: StoryObj<typeof meta> = {};

export const Filled: StoryObj<typeof meta> = {
  args: {
    values: {
      equipment: "01",
      type: "02",
      quantity: "1",
      gasConsumption: "1.2",
    },
  },
};
