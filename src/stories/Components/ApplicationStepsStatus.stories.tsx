import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { CheckIcon } from "@egov3/graphics/Basic/Check";
import { EditNoteIcon } from "@egov3/graphics/General/EditNote";
import { HourglassIcon } from "@egov3/graphics/General/Hourglass";

import { ApplicationStepsStatus } from "src/components/ApplicationStepsStatus";

import { CardWrapperItem } from "../CardWrapperItem";

const defaultSteps = [
  {
    icon: <EditNoteIcon width={16} height={16} />,
    id: "sent",
    state: "default" as const,
    title: "Заполнение данных",
  },
  {
    icon: <HourglassIcon width={16} height={16} />,
    id: "response",
    state: "default" as const,
    title: "Обработка запроса",
  },
  {
    icon: <CheckIcon width={16} height={16} />,
    id: "result",
    state: "default" as const,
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
