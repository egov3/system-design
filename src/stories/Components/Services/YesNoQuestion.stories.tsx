import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import { type TYesNoAnswer, YesNoQuestion } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/YesNoQuestion",
  component: YesNoQuestion,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    answer: { table: { disable: true } },
    onChange: { table: { disable: true } },
  },
  args: {
    lang: "ru",
    name: "unsubscribe",
    question: "У вас имеется активная подписка. Желаете отписаться?",
    answer: null,
    onChange: fn(),
  },
  render: (args) => {
    const [answer, setAnswer] = useState<TYesNoAnswer | null>(args.answer);

    return (
      <CardWrapperItem>
        <YesNoQuestion
          {...args}
          answer={answer}
          onChange={(value) => {
            setAnswer(value);
            args.onChange?.(value);
          }}
        />
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof YesNoQuestion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { answer: "yes", isDisabled: true },
};
