import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { InfoStrokeIcon } from "@egov3/graphics/General/InfoStroke";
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
    illustration: <InfoStrokeIcon width={80} height={80} />,
    children: (
      <Title
        isCentered={true}
        size="medium"
        title="Заголовок сообщения"
        subtext="Описание сообщения"
      />
    ),
    button: (
      <Button variant="tinted" size="medium" onClick={fn()}>
        Действие
      </Button>
    ),
  },
  decorators: [
    (Story) => (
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
