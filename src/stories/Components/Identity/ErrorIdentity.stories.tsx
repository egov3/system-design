import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { ErrorIdentity, IdentityModal } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Identity/ErrorIdentity",
  component: ErrorIdentity,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story, context) => (
      <CardWrapperItem>
        <IdentityModal
          lang={context.args.lang}
          handleLogoClick={fn()}
          goBackService={fn()}
        >
          <Story />
        </IdentityModal>
      </CardWrapperItem>
    ),
  ],
  tags: ["autodocs"],
  args: {
    onReturn: fn(),
    lang: "ru",
    message: "Пожалуйста, попробуйте снова позже.",
  },
} satisfies Meta<typeof ErrorIdentity>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Russian: Story = {};

export const English: Story = {
  args: {
    lang: "en",
    message: "Please try again later.",
  },
};

export const Kazakh: Story = {
  args: {
    lang: "kk",
    message: "Кейінірек қайталап көріңіз.",
  },
};
