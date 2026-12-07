import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { HelpPopularQuestions } from "~components";
import { HELP_POPULAR_QUESTIONS } from "~constants/mock/HelpPopularQuestions";

const meta = {
  title: "Components/Help/HelpPopularQuestions",
  component: HelpPopularQuestions,
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    onToggle: { table: { disable: true } },
    tabs: { control: false },
  },
  args: {
    lang: "ru",
    title: HELP_POPULAR_QUESTIONS.TITLE,
    questions: HELP_POPULAR_QUESTIONS.ITEMS,
    openQuestionId: null,
    onToggle: fn(),
  },
  render: (args) => {
    const [{ openQuestionId, tabs }, updateArgs] = useArgs();

    return (
      <HelpPopularQuestions
        {...args}
        openQuestionId={openQuestionId}
        onToggle={(id) => {
          args.onToggle(id);
          updateArgs({ openQuestionId: openQuestionId === id ? null : id });
        }}
        tabs={
          tabs !== undefined
            ? {
                ...tabs,
                onChange: (tabKey) => {
                  args.tabs?.onChange?.(tabKey);
                  updateArgs({ tabs: { ...tabs, activeTab: tabKey } });
                },
              }
            : undefined
        }
      />
    );
  },
} satisfies Meta<typeof HelpPopularQuestions>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { questions: [] } };

export const WithTabs: Story = {
  args: {
    tabs: {
      items: HELP_POPULAR_QUESTIONS.TABS,
      activeTab: HELP_POPULAR_QUESTIONS.TABS[0].key,
      onChange: fn(),
    },
  },
};
