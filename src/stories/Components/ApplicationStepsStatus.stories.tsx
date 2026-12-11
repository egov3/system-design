import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { CheckIcon } from "@egov3/graphics/Basic/Check";
import { EditNoteIcon } from "@egov3/graphics/General/EditNote";
import { HourglassIcon } from "@egov3/graphics/General/Hourglass";

import { ApplicationStepsStatus } from "src/components/ApplicationStepsStatus";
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

const meta: Meta<typeof ApplicationStepsStatus> = {
  title: "Components/ApplicationStepsStatus",
  component: ApplicationStepsStatus,
  parameters: {
    layout: "centered",
  },
  args: {
    handleUpdateOrDownload: () => {},
    isWithButton: true,
    statusStepItem: defaultSteps,
    title: "Шаги",
    titleBtn: "Обновить статус",
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div style={{ backgroundColor: "#fff", width: "282px" }}>
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ApplicationStepsStatus>;

export const Default: Story = {};

export const servicesStep: Story = {
  args: {
    isSmallVariant: false,
    isWithButton: false,
    statusStepItem: servicesSteps,
    title: "Статус",
  },
};

export const presaleStep: Story = {
  args: {
    isSmallVariant: true,
  },
};
