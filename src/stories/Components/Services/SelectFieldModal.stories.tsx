import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { SelectFieldModal } from "~components";

const longOptions = Array.from({ length: 16 }, (_, i) => ({
  value: String(i + 1),
  label: `${100 + i}ABC02`,
  hintText: i % 2 ? "Снят с учёта" : "Действующий",
}));

const mobileStory = {
  globals: { viewport: { value: "mobile2" } },
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "852px" } },
  },
};

const meta = {
  title: "Components/Services/SelectFieldModal",
  component: SelectFieldModal,
  argTypes: { isMobile: { control: false } },
  decorators: [
    (Story, { parameters }) => (
      <div
        style={{
          height: parameters.storyHeight ?? "640px",
          transform: "translateZ(0)",
        }}
      >
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  args: {
    lang: "ru",
    title: "Выберите госномер",
    name: "vehicle",
    options: [
      { value: "1", label: "123ABC02", hintText: "Действующий" },
      { value: "2", label: "456DEF02", hintText: "Снят с учёта" },
    ],
    selected: "",
    onConfirm: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof SelectFieldModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { name: "vehicleDefault" },
};

export const LongList: Story = {
  args: { name: "vehicleLongList", options: longOptions },
};

export const WithSearch: Story = {
  args: {
    name: "vehicleWithSearch",
    options: longOptions,
    isWithSearch: true,
    isFixedHeight: true,
  },
  parameters: { storyHeight: "1000px" },
};

export const Empty: Story = {
  args: {
    name: "vehicleEmpty",
    options: [],
    isWithSearch: true,
    isFixedHeight: true,
  },
  parameters: { storyHeight: "1000px" },
};

export const MobileShortList: Story = {
  ...mobileStory,
  args: { name: "vehicleMobileShortList", isMobile: true },
};

export const MobileLongList: Story = {
  ...mobileStory,
  args: {
    name: "vehicleMobileLongList",
    options: longOptions,
    isMobile: true,
  },
};

export const MobileWithSearch: Story = {
  ...mobileStory,
  args: {
    name: "vehicleMobileWithSearch",
    options: longOptions,
    isWithSearch: true,
    isMobile: true,
  },
};

export const MobileEmpty: Story = {
  ...mobileStory,
  args: {
    name: "vehicleMobileEmpty",
    options: [],
    isWithSearch: true,
    isMobile: true,
  },
};
