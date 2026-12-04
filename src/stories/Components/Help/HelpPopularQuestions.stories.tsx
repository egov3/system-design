import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { HelpPopularQuestions } from "~components";
import { HELP_POPULAR_QUESTIONS } from "~constants/mock/HelpPopularQuestions";

const meta = {
  title: "Components/Help/HelpPopularQuestions",
  component: HelpPopularQuestions,
  argTypes: { lang: { control: "select", options: ["ru", "kk", "en"] } },
  args: {
    lang: "ru",
    title: HELP_POPULAR_QUESTIONS.TITLE,
    questions: HELP_POPULAR_QUESTIONS.ITEMS,
    openQuestionId: null,
    onToggle: fn(),
  },
} satisfies Meta<typeof HelpPopularQuestions>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [{ openQuestionId }, updateArgs] = useArgs();

    return (
      <HelpPopularQuestions
        {...args}
        openQuestionId={openQuestionId}
        onToggle={(id) => {
          args.onToggle(id);
          updateArgs({ openQuestionId: openQuestionId === id ? null : id });
        }}
      />
    );
  },
};

export const Empty: Story = { args: { questions: [] } };

export const WithTabs: Story = {
  args: {
    tabs: {
      items: HELP_POPULAR_QUESTIONS.TABS,
      activeTab: HELP_POPULAR_QUESTIONS.TABS[0].key,
      onChange: fn(),
    },
  },
  render: (args) => {
    const [{ tabs }, updateArgs] = useArgs();

    return (
      <HelpPopularQuestions
        {...args}
        tabs={{
          ...tabs,
          onChange: (tabKey) => {
            updateArgs({ tabs: { ...tabs, activeTab: tabKey } });
            args.tabs?.onChange(tabKey);
          },
        }}
      />
    );
  },
};
