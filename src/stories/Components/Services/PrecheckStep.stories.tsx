import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { Button } from "~baseComponents";
import { PrecheckStep, StepHint } from "~components";
import { PRECHECK_STEP_CHECKS } from "~constants/mock/PrecheckStep";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/PrecheckStep",
  component: PrecheckStep,
  parameters: { layout: "centered" },
  argTypes: { action: { control: false } },
  args: {
    lang: "ru",
    checks: PRECHECK_STEP_CHECKS,
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div style={{ width: 600 }}>
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof PrecheckStep>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithAction: Story = {
  args: {
    action: (
      <StepHint
        hints={["Для продолжения выполните действие по кнопке."]}
        button={
          <Button variant="tinted" aria-label="Выполнить действие">
            Выполнить действие
          </Button>
        }
      />
    ),
  },
};
