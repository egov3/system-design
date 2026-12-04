import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";

import { type IS022OfferTableProps, S022OfferTable } from "~components";
import {
  S022_OFFER_TABLE_LESSONS,
  S022_OFFER_TABLE_VACANCIES,
} from "~constants/mock/S022/S022OfferTable";

import { CardWrapperItem } from "../../../CardWrapperItem";

const S022OfferTableWithState = (args: IS022OfferTableProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <CardWrapperItem>
      <div style={{ width: 748 }}>
        <S022OfferTable
          {...args}
          selection={{ selectedId, onSelect: setSelectedId }}
        />
      </div>
    </CardWrapperItem>
  );
};

const meta = {
  title: "Components/Services/S022/S022OfferTable",
  component: S022OfferTable,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    lang: "ru",
    type: "vacancies",
    vacancies: S022_OFFER_TABLE_VACANCIES,
    lessons: [],
  },
  argTypes: {
    lang: {
      control: "inline-radio",
      options: ["ru", "kk", "en"],
    },
  },
  render: (args) => <S022OfferTableWithState {...args} />,
} satisfies Meta<typeof S022OfferTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { isSearchable: true } };

export const FewVacancies: Story = {
  args: {
    vacancies: S022_OFFER_TABLE_VACANCIES.slice(0, 2),
  },
};

export const Lessons: Story = {
  args: {
    type: "lessons",
    lessons: S022_OFFER_TABLE_LESSONS,
  },
};

export const EmptyLessons: Story = {
  args: {
    type: "lessons",
  },
};
