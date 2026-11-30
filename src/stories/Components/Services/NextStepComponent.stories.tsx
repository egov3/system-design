import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/internal/test";

import { NextStepComponent } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/NextStepComponent",
  component: NextStepComponent,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {
    handleNextStepClick: fn(),
  },
} satisfies Meta<typeof NextStepComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    lang: "ru",
    disabled: false,
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            width: "500px",
            height: "100px",
            backgroundColor: "#fff",
            paddingTop: "10px",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
};

const MOBILE_SCROLL_ITEMS = Array.from(
  { length: 8 },
  (_, index) => `Пункт формы ${index + 1}`,
);

export const Mobile: Story = {
  args: {
    lang: "ru",
    disabled: false,
    isMobile: true,
  },
  render: (args) => (
    <CardWrapperItem>
      <div
        style={{
          width: "375px",
          height: "360px",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f5f7fa",
          borderRadius: "12px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            padding: "16px",
          }}
        >
          {MOBILE_SCROLL_ITEMS.map((item) => (
            <div
              key={item}
              style={{
                padding: "16px",
                backgroundColor: "#fff",
                borderRadius: "12px",
              }}
            >
              {item}
            </div>
          ))}
        </div>
        <NextStepComponent {...args} />
      </div>
    </CardWrapperItem>
  ),
};
