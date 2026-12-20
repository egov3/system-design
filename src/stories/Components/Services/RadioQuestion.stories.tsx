import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import { RadioQuestion } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/RadioQuestion",
  component: RadioQuestion,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    name: { control: false },
    direction: { control: "select", options: ["vertical", "horizontal"] },
    selected: { table: { disable: true } },
    onChange: { table: { disable: true } },
  },
  args: {
    name: "relation",
    question: "Кем вы приходитесь умершему?",
    items: [
      { value: "parent", label: "Родитель" },
      { value: "spouse", label: "Супруг(-а)" },
      { value: "child", label: "Ребенок" },
      { value: "trustee", label: "Доверенное лицо" },
    ],
    selected: null,
    onChange: fn(),
  },
  render: (args) => {
    const [selected, setSelected] = useState<string | null>(args.selected);
    return (
      <CardWrapperItem>
        <div
          style={{
            backgroundColor: "var(--surface-surface-2)",
            padding: "16px",
          }}
        >
          <RadioQuestion
            {...args}
            selected={selected}
            onChange={(value) => {
              setSelected(value);
              args.onChange?.(value);
            }}
          />
        </div>
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof RadioQuestion>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Horizontal: Story = {
  args: {
    direction: "horizontal",
  },
};
export const Mobile: Story = {
  args: {
    isMobile: true,
  },
};
export const Disabled: Story = {
  args: {
    selected: "spouse",
    isDisabled: true,
  },
};
