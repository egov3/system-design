import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { AddChild } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/AddChild",
  component: AddChild,
  parameters: {
    layout: "padded",
    docs: { story: { height: "640px" } },
  },
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
  },
  decorators: [
    (Story, { args }) =>
      args.isMobile ? (
        <div
          style={{
            transform: "translateZ(0)",
            position: "relative",
            width: 390,
            height: 600,
            margin: "0 auto",
            padding: 16,
            overflow: "hidden",
            borderRadius: 24,
            border: "1px solid var(--border-stroke-primary)",
            backgroundColor: "var(--surface-surface-1)",
          }}
        >
          <Story />
        </div>
      ) : (
        <CardWrapperItem>
          <Story />
        </CardWrapperItem>
      ),
  ],
  args: {
    lang: "ru",
    isChildListEmpty: false,
    isMobile: false,
    description:
      "Если в списке нет нужного ребёнка, вы можете добавить его в личном кабинете",
    buttonText: "Добавить ребёнка",
    confirm: {
      title: "Переход к добавлению ребёнка",
      description:
        "Вы будете перенаправлены на сервис актуализации сведений о детях",
      confirmText: "Перейти",
      cancelText: "Отмена",
    },
    onConfirm: fn(),
  },
} satisfies Meta<typeof AddChild>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmptyList: Story = {
  args: { isChildListEmpty: true },
};

export const LongDescription: Story = {
  args: {
    description:
      "Если в списке нет нужного ребёнка, вы можете добавить его в личном кабинете.\nПосле актуализации сведений вернитесь к оформлению услуги.",
  },
};

export const Mobile: Story = {
  parameters: { layout: "fullscreen" },
  args: { isMobile: true },
};
