import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { CheckStatus } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/CheckStatus",
  component: CheckStatus,
  parameters: { layout: "centered" },
  argTypes: {
    status: { control: "select", options: ["loading", "success", "error"] },
    progress: { control: { type: "range", min: 0, max: 100, step: 1 } },
    action: { control: false },
  },
  args: {
    status: "loading",
    progress: 50,
    title: "Идет проверка",
    description: "Ожидание завершения верификации...",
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
} satisfies Meta<typeof CheckStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const Success: Story = {
  args: {
    status: "success",
    title: "Проверка пройдена",
    description: "Вы успешно прошли проверку",
  },
};

export const Failed: Story = {
  args: {
    status: "error",
    title: "Проверка не пройдена",
    description: "Время сессии истекло. Пожалуйста, начните заново",
    action: { label: "Ввести код из eGov Mobile", onClick: fn() },
  },
};
