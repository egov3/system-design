import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { CheckIcon } from "@egov3/graphics/Basic/Check";
import { EditNoteIcon } from "@egov3/graphics/General/EditNote";
import { HourglassIcon } from "@egov3/graphics/General/Hourglass";
import { fn } from "storybook/test";

import type { IStatusStepItem } from "~interfaces/StatusStepper";

import { StatusStepsBlock } from "~components";

import { CardWrapperItem } from "../CardWrapperItem";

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

const withCard = (Story: React.ComponentType, isPadding = false) => (
  <CardWrapperItem>
    <div
      style={{
        backgroundColor: "var(--surface-surface-2)",
        width: "282px",
        ...(isPadding && {
          display: "flex",
          flexDirection: "column",
          height: "300px",
          padding: "16px 16px 0",
        }),
      }}
    >
      <Story />
    </div>
  </CardWrapperItem>
);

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
  decorators: [
    (Story, context) => withCard(Story, context.parameters.isPadding === true),
  ],
  argTypes: { steps: { control: false }, button: { control: false } },
} satisfies Meta<typeof StatusStepsBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const presaleStep: Story = {
  args: {
    variant: "small",
  },
};
export const presaleStepIsMobile: Story = {
  args: {
    variant: "smallMobile",
    button: {
      label: "Заказать услугу",
      onClick: fn(),
    },
  },
  parameters: {
    isPadding: true,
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
