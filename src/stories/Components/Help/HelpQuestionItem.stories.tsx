import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { HelpQuestionAnswer, HelpQuestionItem } from "~components";
import { HELP_QUESTION_ANSWER } from "~constants/mock/HelpQuestionAnswer";
import { HELP_QUESTION_ITEM_TITLE } from "~constants/mock/HelpQuestionItem";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Help/HelpQuestionItem",
  component: HelpQuestionItem,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: { control: "boolean" },
    children: { table: { disable: true } },
  },
  args: {
    title: HELP_QUESTION_ITEM_TITLE,
    isOpen: false,
    onToggle: fn(),
    children: (
      <HelpQuestionAnswer
        lang="ru"
        title={HELP_QUESTION_ANSWER.TITLE}
        updatedDate={HELP_QUESTION_ANSWER.UPDATED_DATE}
        html={HELP_QUESTION_ANSWER.HTML}
      />
    ),
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <Story />
      </CardWrapperItem>
    ),
  ],
  render: (args) => {
    const [{ isOpen }, updateArgs] = useArgs();

    return (
      <HelpQuestionItem
        {...args}
        isOpen={isOpen}
        onToggle={() => {
          updateArgs({ isOpen: !isOpen });
        }}
      />
    );
  },
} satisfies Meta<typeof HelpQuestionItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Opened: Story = {
  args: { isOpen: true },
};

export const OpenedWithoutAnswer: Story = {
  args: { isOpen: true, children: undefined },
};
