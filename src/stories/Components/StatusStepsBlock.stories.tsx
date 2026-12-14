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
const meta = {
  title: "Components/StatusStepsBlock",
  component: StatusStepsBlock,
  parameters: {
    layout: "centered",
  },
  args: {
    statusStepItem: defaultSteps,
    title: "Шаги",
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            backgroundColor: "var(--surface-surface-2)",
            width: "282px",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof StatusStepsBlock>;
export default meta;
type Story = StoryObj<typeof meta>;
export const presaleStep: Story = {
  args: {
    isSmallVariant: true,
    buttonConfig: {
      onClick: fn(),
      isDisabled: false,
      titleBtn: "Заказать услугу",
      ariaTitleBtn: "Заказать услугу",
    },
  },
};
export const servicesStep: Story = {
  args: {
    statusStepItem: servicesSteps,
    title: "Статус",
  },
};
