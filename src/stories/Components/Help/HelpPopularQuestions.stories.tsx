import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { action } from "storybook/actions";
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

export const WithTabs: Story = {
  render: (args) => {
    const [activeTab, setActiveTab] = useState(
      HELP_POPULAR_QUESTIONS.TABS[0].key,
    );

    return (
      <HelpPopularQuestions
        {...args}
        tabs={{
          items: HELP_POPULAR_QUESTIONS.TABS,
          activeTab,
          onChange: (tabKey) => {
            setActiveTab(tabKey);
            action("tabs.onChange")(tabKey);
          },
        }}
      />
    );
  },
};
