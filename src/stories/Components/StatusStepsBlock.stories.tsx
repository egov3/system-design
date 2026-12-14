import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { CheckIcon } from "@egov3/graphics/Basic/Check";
import { EditNoteIcon } from "@egov3/graphics/General/EditNote";
import { HourglassIcon } from "@egov3/graphics/General/Hourglass";

import { StatusStepsBlock } from "src/components/StatusStepsBlock";
import { IStatusStepItem } from "~interfaces/StatusStepper";

import { CardWrapperItem } from "../CardWrapperItem";

const defaultSteps: IStatusStepItem[] = [
  {
    icon: <EditNoteIcon width={16} height={16} />,
    id: "sent",
    state: "default",
    title: "Заполнение данных",
  },
  {
    icon: <HourglassIcon width={16} height={16} />,
    id: "response",
    state: "default",
    title: "Обработка запроса",
  },
  {
    icon: <CheckIcon width={16} height={16} />,
    id: "result",
    state: "default",
    title: "Результат услуги",
  },
];

const servicesSteps: IStatusStepItem[] = [
  {
    icon: <EditNoteIcon width={16} height={16} />,
    id: "sent",
    state: "current",
    title: "Заполнение данных",
    variant: "dot",
  },
  {
    icon: <HourglassIcon width={16} height={16} />,
    id: "response",
    state: "pending",
    title: "Обработка запроса",
  },
  {
    icon: <CheckIcon width={16} height={16} />,
    id: "result",
    state: "pending",
    title: "Результат услуги",
  },
];

const meta: Meta<typeof StatusStepsBlock> = {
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
            backgroundColor: "#fff",
            width: "282px",
            display: "flex",
            flexDirection: "column",
            height: "fitContent",
            padding: "16px 16px 0px",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StatusStepsBlock>;

export const presaleStep: Story = {
  args: {
    isSmallVariant: true,
    buttonConfig: {
      onClick: () => {},
      isDisabled: false,
      titleBtn: "Заказать услугу",
      ariaTitleBtn: "Заказать услугу",
    },
  },
};

export const presaleStepIsMobile: Story = {
  args: {
    isMobile: true,
    isSmallVariant: true,
    buttonConfig: {
      onClick: () => {},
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
