import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { DigitalIdStep } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Identity/DigitalIdStep",
  component: DigitalIdStep,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
  },
  args: {
    lang: "ru",
    onClick: fn(),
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
              padding: "16px",
              borderRadius: "12px",
              backgroundColor: "var(--page-color-background-white)",
            }}
          >
            <Story />
          </div>
        </CardWrapperItem>
      ),
  ],
} satisfies Meta<typeof DigitalIdStep>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomDescriptions: Story = {
  args: {
    descriptions: [
      "Для получения услуги необходимо пройти видео-верификацию в Digital ID. Без успешного прохождения видео-верификации оформление услуги невозможно.",
      "Для прохождения видео-верификации потребуется камера. Разрешите доступ к камере, когда появится запрос.",
    ],
  },
};

export const Mobile: Story = {
  args: { isMobile: true },
};
