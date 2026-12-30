"use client";

import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/internal/test";

import { Dialog, DropdownSelect } from "../../baseComponents";
import { CardWrapperItem } from "../CardWrapperItem";

const options = [
  { label: "Астана", value: "astana" },
  { label: "Алматы", value: "almaty" },
  {
    label: "Восточно-Казахстанская область, город Усть-Каменогорск",
    value: "eastKazakhstan",
  },
  { label: "Шымкент", value: "shymkent" },
  { label: "Абайская область", value: "abai" },
  { label: "Акмолинская область", value: "akmola" },
  { label: "Актюбинская область", value: "aktobe" },
  { label: "Алматинская область", value: "almatyRegion" },
  { label: "Атырауская область", value: "atyrau" },
  { label: "Жамбылская область", value: "zhambyl" },
  { label: "Карагандинская область", value: "karaganda" },
  { label: "Костанайская область", value: "kostanay" },
];

const meta = {
  title: "BaseComponents/DropdownSelect",
  component: DropdownSelect,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            height: "400px",
            width: "400px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
  tags: ["autodocs"],
  args: { setSelectedOption: fn() },
} satisfies Meta<typeof DropdownSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

const InteractiveDropdownSelect = (args: typeof DropdownSelectDefault.args) => {
  const [selectedOption, setSelectedOption] = useState(args.selectedOption);

  return (
    <DropdownSelect
      {...args}
      selectedOption={selectedOption}
      setSelectedOption={setSelectedOption}
    />
  );
};

export const DropdownSelectDefault: Story = {
  args: {
    labelText: "Регион",
    name: "region",
    options,
    selectedOption: "",
    disabled: false,
    error: false,
    lang: "ru",
  },
  render: (args) => <InteractiveDropdownSelect {...args} />,
};

export const DropdownSelectPreselected: Story = {
  args: {
    ...DropdownSelectDefault.args,
    selectedOption: "astana",
  },
  render: (args) => <InteractiveDropdownSelect {...args} />,
};

export const DropdownSelectWithError: Story = {
  args: {
    ...DropdownSelectDefault.args,
    error: true,
  },
  render: (args) => <InteractiveDropdownSelect {...args} />,
};

export const DropdownSelectDisabled: Story = {
  args: {
    ...DropdownSelectDefault.args,
    disabled: true,
  },
  render: (args) => <InteractiveDropdownSelect {...args} />,
};

export const DropdownSelectWithSearch: Story = {
  args: {
    ...DropdownSelectDefault.args,
    isWithSearch: true,
  },
  render: (args) => <InteractiveDropdownSelect {...args} />,
};

export const DropdownSelectWithSearchLoading: Story = {
  args: {
    ...DropdownSelectDefault.args,
    options: [],
    isWithSearch: true,
    isLoading: true,
  },
  render: (args) => <InteractiveDropdownSelect {...args} />,
};

export const DropdownSelectInDialog: Story = {
  args: {
    ...DropdownSelectDefault.args,
    options: [
      { label: "Да", value: "yes" },
      { label: "Нет", value: "no" },
    ],
  },
  parameters: {
    docs: { story: { inline: false, height: "700px" } },
  },
  render: (args) => (
    <Dialog
      lang={args.lang}
      size="M"
      isAnimated={false}
      isDividerBottom={true}
      header={{ stepText: "Раздел 1 из 1", title: "Повышение температуры" }}
      footerButtons={[{ text: "Далее", onClick: fn() }]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {["Температура", "Длительность", "Лекарства", "Обращение"].map(
          (label) => (
            <InteractiveDropdownSelect
              key={label}
              {...args}
              labelText={label}
              name={label}
            />
          ),
        )}
      </div>
    </Dialog>
  ),
};
