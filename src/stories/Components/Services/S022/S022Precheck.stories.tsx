import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { S022Precheck } from "~components";
import { S022_PRECHECK_CHECKS } from "~constants/mock/S022/S022Precheck";

import { CardWrapperItem } from "../../../CardWrapperItem";

const meta = {
  title: "Components/Services/S022/S022Precheck",
  component: S022Precheck,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    lang: "ru",
    checks: S022_PRECHECK_CHECKS,
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div style={{ width: 600 }}>
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof S022Precheck>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
