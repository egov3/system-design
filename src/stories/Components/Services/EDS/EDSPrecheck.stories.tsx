import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { EDSPrecheck } from "~components";
import { EDS_PRECHECK_CHECKS } from "~constants/mock/EDS/EDSPrecheck";

import { CardWrapperItem } from "../../../CardWrapperItem";

const meta = {
  title: "Components/Services/EDS/EDSPrecheck",
  component: EDSPrecheck,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    lang: "ru",
    checks: EDS_PRECHECK_CHECKS,
    isPhoneRegistrationAvailable: true,
    onRegisterPhoneClick: fn(),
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
} satisfies Meta<typeof EDSPrecheck>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithoutPhoneRegistration: Story = {
  args: { isPhoneRegistrationAvailable: false },
};
