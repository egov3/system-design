import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { Button } from "~baseComponents";
import { StepHint } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/StepHint",
  component: StepHint,
  parameters: { layout: "centered" },
  argTypes: { button: { control: false } },
  args: {
    hints: [
      "Для дальнейшего оказания услуги обязательно подтвердите согласие.",
    ],
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <Story />
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof StepHint>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const SeveralLines: Story = {
  args: {
    hints: [
      "Пособие назначается членам семьи, имеющим на него право - супругу или супруге, детям и подопечным.",
      "Если заявителем является доверенное лицо, на одном из следующих этапов потребуется загрузить доверенность.",
      "Для дальнейшего оказания услуги обязательно подтвердите согласие.",
    ],
  },
};
export const WithButton: Story = {
  args: {
    button: (
      <Button variant="tinted" aria-label="Добавить члена семьи">
        Добавить члена семьи
      </Button>
    ),
  },
};
