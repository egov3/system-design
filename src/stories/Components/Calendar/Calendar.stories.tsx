import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";

import type { ISelectedPeriod } from "~interfaces/Calendar";

import { Button } from "~baseComponents";
import { Calendar, type ICalendarProps } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const DefaultCalendarPreview = (args: ICalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedPeriod, setSelectedPeriod] = useState<ISelectedPeriod>({
    fromDate: null,
    toDate: null,
    periodSelected: false,
  });

  return (
    <Calendar
      {...args}
      selectedDate={selectedDate}
      onDateChange={setSelectedDate}
      selectedPeriod={selectedPeriod}
      onPeriodChange={setSelectedPeriod}
    />
  );
};

const PeriodCalendarPreview = (args: ICalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedPeriod, setSelectedPeriod] = useState<ISelectedPeriod>({
    fromDate: null,
    toDate: null,
    periodSelected: false,
  });

  return (
    <Calendar
      {...args}
      selectedDate={selectedDate}
      onDateChange={setSelectedDate}
      selectedPeriod={selectedPeriod}
      onPeriodChange={setSelectedPeriod}
    />
  );
};

const MobilePeriodCalendarPreview = (args: ICalendarProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState<ISelectedPeriod>({
    fromDate: null,
    toDate: null,
    periodSelected: false,
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <Button
        size="large"
        onClick={() => {
          setIsOpen(true);
        }}
      >
        Open calendar
      </Button>
    );
  }

  return (
    <Calendar
      {...args}
      isMobile
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      selectedDate={selectedDate}
      onDateChange={setSelectedDate}
      selectedPeriod={selectedPeriod}
      onPeriodChange={setSelectedPeriod}
    />
  );
};

const meta = {
  title: "Components/Calendar/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            width: 600,
            height: 400,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
  args: {
    isOpen: true,
    lang: "ru",
  },
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    onSave: {
      action: (date: Date | null | ISelectedPeriod) => {
        console.log(date);
      },
    },
  },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    mode: "default",
  },
  render: (args) => <DefaultCalendarPreview {...args} />,
};

export const Period: Story = {
  args: {
    mode: "period",
  },
  render: (args) => <PeriodCalendarPreview {...args} />,
};

export const MobilePeriod: Story = {
  args: {
    mode: "period",
    isMobile: true,
  },
  render: (args) => <MobilePeriodCalendarPreview {...args} />,
};

export const PeriodWithLimits: Story = {
  args: {
    mode: "period",
    minDate: new Date(2026, 5, 14),
    maxDate: new Date(),
    maxPeriodMonths: 3,
  },
  render: (args) => <PeriodCalendarPreview {...args} />,
};
