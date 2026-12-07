import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { AddChild } from "../../../components/Services/AddChild";
import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/AddChild",
  component: AddChild,
  parameters: {
    layout: "padded",
    docs: { story: { inline: false, iframeHeight: 640 } },
  },
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <Story />
      </CardWrapperItem>
    ),
  ],
  args: {
    lang: "ru",
    isChildListEmpty: false,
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
  args: {
    isChildListEmpty: true,
  },
};

export const LongDescription: Story = {
  args: {
    description:
      "Если в списке нет нужного ребёнка, вы можете добавить его в личном кабинете.\nПосле актуализации сведений вернитесь к оформлению услуги.",
  },
};
