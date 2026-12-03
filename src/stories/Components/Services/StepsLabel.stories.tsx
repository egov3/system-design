import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { StepsLabel } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/StepsLabel",
  component: StepsLabel,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    label: "Сведения о заявителе",
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <Story />
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof StepsLabel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  args: {
    isMobile: true,
  },
};
