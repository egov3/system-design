import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { CheckIcon } from "@egov3/graphics/Basic/Check";
import { EditNoteIcon } from "@egov3/graphics/General/EditNote";
import { HourglassIcon } from "@egov3/graphics/General/Hourglass";
import { fn } from "storybook/test";

import type { IStatusStepItem } from "~interfaces/StatusStepper";

import { StatusStepsBlock } from "src/components/StatusStepsBlock";
import { IStatusStepsBlockBaseProps } from "~interfaces/StatusStepsBlock";

import { CardWrapperItem } from "../CardWrapperItem";

export type TStatusStepsBlockStoryProps = IStatusStepsBlockBaseProps & {
  isSmall?: boolean;
  isMobile?: boolean;
};

const defaultSteps: IStatusStepItem[] = [
  {
    id: "sent",
    icon: <EditNoteIcon width={16} height={16} />,
    state: "default",
    title: "Заполнение данных",
  },
  {
    id: "response",
    icon: <HourglassIcon width={16} height={16} />,
    state: "default",
    title: "Обработка запроса",
  },
  {
    id: "result",
    icon: <CheckIcon width={16} height={16} />,
    state: "default",
    title: "Результат услуги",
  },
];

const servicesSteps: IStatusStepItem[] = defaultSteps.map((step, i) => ({
  ...step,
  state: i === 0 ? "current" : "pending",
  variant: i === 0 ? "dot" : undefined,
}));
const meta = {
  title: "Components/StatusStepsBlock",
  component: StatusStepsBlock,
  parameters: {
    layout: "centered",
  },
  args: {
    steps: defaultSteps,
    title: "Шаги",
    "aria-label": "Шаги",
    button: {
      onClick: fn(),
      label: "Заказать услугу",
      ariaLabel: "Заказать услугу",
    },
  },
  argTypes: { steps: { control: false }, button: { control: false } },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            backgroundColor: "var(--surface-surface-2)",
            width: "282px",
            display: "flex",
            flexDirection: "column",
            height: "400px",
            padding: "16px 16px 0px",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof StatusStepsBlock>;
export default meta;
type Story = StoryObj<{
  args: TStatusStepsBlockStoryProps;
}>;
export const presaleStep: Story = {
  args: {
    isSmall: true,
  },
};
export const presaleStepIsMobile: Story = {
  args: {
    isMobile: true,
    isSmall: true,
    button: {
      onClick: () => {},
      label: "Заказать услугу",
      ariaLabel: "Заказать услугу",
    },
  },
};
export const servicesStep: Story = {
  args: { steps: servicesSteps, title: "Статус", button: undefined },
};
export const servicesStepWithButton: Story = {
  args: {
    steps: servicesSteps,
    title: "Статус",
    button: { label: "Обновить статус", onClick: fn() },
  },
};
