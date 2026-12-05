import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { RegistrationErrorIllustration } from "@egov3/graphics/Illustrations/RegistrationError";
import { fn } from "storybook/test";

import { Button, StepMessage, Title } from "~baseComponents";

import { CardWrapperItem } from "../CardWrapperItem";

const meta = {
  title: "BaseComponents/StepMessage",
  component: StepMessage,
  parameters: { layout: "centered" },
  argTypes: {
    illustration: { control: false },
    children: { control: false },
    button: { control: false },
  },
  args: {
    illustration: <RegistrationErrorIllustration />,
    children: (
      <Title
        isCentered={true}
        size="medium"
        title="Не удалось подтвердить оплату"
        subtext="Попробуйте проверить оплату повторно."
      />
    ),
    button: (
      <Button variant="tinted" size="medium" onClick={fn()}>
        Вернуться к оплате
      </Button>
    ),
  },
  decorators: [
    (Story, { args }) =>
      args.isMobile ? (
        <div
          style={{
            width: "375px",
            height: "600px",
            backgroundColor: "var(--page-color-background-white)",
          }}
        >
          <Story />
        </div>
      ) : (
        <CardWrapperItem>
          <div
            style={{
              width: "600px",
              borderRadius: "12px",
              backgroundColor: "var(--page-color-background-white)",
            }}
          >
            <Story />
          </div>
        </CardWrapperItem>
      ),
  ],
} satisfies Meta<typeof StepMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutButton: Story = {
  args: { button: undefined },
};

export const Mobile: Story = {
  args: { isMobile: true },
};
