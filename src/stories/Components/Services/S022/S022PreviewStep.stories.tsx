import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { S022PreviewStep } from "~components";
import { S022_OFFER_TABLE_LESSONS } from "~constants/mock/S022/S022OfferTable";
import { S022_PREVIEW_STEP } from "~constants/mock/S022/S022PreviewStep";

import { CardWrapperItem } from "../../../CardWrapperItem";

const meta = {
  title: "Components/Services/S022/S022PreviewStep",
  component: S022PreviewStep,
  parameters: {
    layout: "centered",
  },
  args: {
    lang: "ru",
    ...S022_PREVIEW_STEP,
    onEditProgram: fn(),
    onEditOffer: fn(),
  },
  argTypes: {
    lang: { control: "inline-radio", options: ["ru", "kk", "en"] },
    offer: { control: false },
  },
  render: (args) => (
    <CardWrapperItem>
      <div style={{ width: 620 }}>
        <S022PreviewStep {...args} />
      </div>
    </CardWrapperItem>
  ),
} satisfies Meta<typeof S022PreviewStep>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Vacancy: Story = {};

export const Lesson: Story = {
  args: {
    offer: {
      type: "lessons",
      vacancies: [],
      lessons: [S022_OFFER_TABLE_LESSONS[0]],
    },
  },
};
