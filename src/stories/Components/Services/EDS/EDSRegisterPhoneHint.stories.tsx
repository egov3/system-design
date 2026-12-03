import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { EDSRegisterPhoneHint } from "~components";

import { CardWrapperItem } from "../../../CardWrapperItem";

const meta = {
  title: "Components/Services/EDS/EDSRegisterPhoneHint",
  component: EDSRegisterPhoneHint,
  args: {
    lang: "ru",
    onRegisterClick: fn(),
  },
  argTypes: {
    lang: {
      control: "inline-radio",
      options: ["ru", "kk", "en"],
    },
  },
  render: (args) => (
    <CardWrapperItem>
      <div style={{ maxWidth: 748 }}>
        <EDSRegisterPhoneHint {...args} />
      </div>
    </CardWrapperItem>
  ),
} satisfies Meta<typeof EDSRegisterPhoneHint>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
