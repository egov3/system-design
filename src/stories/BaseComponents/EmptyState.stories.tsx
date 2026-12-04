import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { EmptyState } from "~baseComponents";

const meta = {
  title: "BaseComponents/EmptyState",
  component: EmptyState,
  parameters: { layout: "centered" },
  argTypes: { icon: { control: false } },
  args: {
    description: "Ничего не найдено",
    buttonText: "",
    isMobile: false,
    onButtonClick: fn(),
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithButton: Story = {
  args: {
    description: "Отсутствуют результаты для выбора",
    buttonText: "Сбросить поиск",
  },
};

export const LongDescription: Story = {
  args: {
    description:
      "По вашему запросу ничего не найдено.\nПопробуйте изменить параметры поиска или добавить данные вручную.",
  },
};

export const Mobile: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div
      style={{
        width: 390,
        height: 700,
        margin: "0 auto",
        overflow: "hidden",
        borderRadius: 24,
        border: "1px solid var(--border-stroke-primary)",
        backgroundColor: "var(--surface-surface-2)",
      }}
    >
      <EmptyState {...args} />
    </div>
  ),
  args: {
    isMobile: true,
    description: "Список детей пуст. Добавьте ребёнка для продолжения",
    buttonText: "Добавить ребёнка",
  },
};
