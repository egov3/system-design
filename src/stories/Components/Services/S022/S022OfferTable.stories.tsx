import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { type IS022OfferTableProps, S022OfferTable } from "~components";
import {
  S022_OFFER_TABLE_LESSONS,
  S022_OFFER_TABLE_VACANCIES,
} from "~constants/mock/S022/S022OfferTable";

import { CardWrapperItem } from "../../../CardWrapperItem";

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
    selection: { selectedId: null, onSelect: fn() },
  },
  argTypes: {
    lang: {
      control: "inline-radio",
      options: ["ru", "kk", "en"],
    },
  },
  render: (args) => {
    const [{ selection }, updateArgs] = useArgs<IS022OfferTableProps>();
    const handleSelect = (id: string) => {
      updateArgs({ selection: selection && { ...selection, selectedId: id } });
      selection?.onSelect(id);
    };

    return (
      <CardWrapperItem>
        <div style={{ width: 748 }}>
          <S022OfferTable
            {...args}
            selection={selection && { ...selection, onSelect: handleSelect }}
          />
        </div>
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof S022OfferTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { isSearchable: true } };

export const SelectedVacancy: Story = {
  args: {
    isSearchable: true,
    selection: {
      selectedId: S022_OFFER_TABLE_VACANCIES[1].id,
      onSelect: fn(),
    },
  },
};

export const ReadOnly: Story = {
  args: {
    selection: undefined,
  },
};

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
