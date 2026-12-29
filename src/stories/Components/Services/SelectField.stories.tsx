import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { SelectField } from "~components";

const meta = {
  title: "Components/Services/SelectField",
  component: SelectField,
  argTypes: { isMobile: { control: false } },
  decorators: [
    (Story) => (
      <div
        style={{
          height: "852px",
          padding: "16px",
          boxSizing: "border-box",
          transform: "translateZ(0)",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    lang: "ru",
    label: "Регион*",
    title: "Выберите регион",
    name: "region",
    options: Array.from({ length: 20 }, (_, index) => ({
      value: String(index),
      label: `Регион ${index + 1}`,
    })),
    selected: "",
    isWithSearch: true,
    isFixedHeight: true,
    onConfirm: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <SelectField
        {...args}
        onConfirm={(selected) => {
          args.onConfirm(selected);
          updateArgs({ selected });
        }}
      />
    );
  },
} satisfies Meta<typeof SelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

const mobileStory = {
  globals: { viewport: { value: "mobile2" } },
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "852px" } },
  },
};

export const Desktop: Story = {};
export const DesktopShortList: Story = {
  args: {
    isWithSearch: false,
    isFixedHeight: false,
    options: meta.args.options.slice(0, 3),
  },
};
export const MobileWithSearch: Story = {
  ...mobileStory,
  args: { isMobile: true },
};
export const MobileShortList: Story = {
  ...mobileStory,
  args: {
    isMobile: true,
    isWithSearch: false,
    options: meta.args.options.slice(0, 3),
  },
};
export const DesktopDisabled: Story = {
  args: { isDisabled: true, selected: "4" },
};
export const DesktopHint: Story = {
  args: { hintText: "Регион, в котором находится нужный ЦОН" },
};
export const DesktopError: Story = {
  args: {
    selected: "0",
    isError: true,
    hintText: "В выбранном регионе нет ЦОНов. Выберите другой регион.",
  },
};
