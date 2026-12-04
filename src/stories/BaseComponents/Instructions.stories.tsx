import type { Meta, StoryObj } from "@storybook/react-webpack5";

import type { ILangProps } from "~interfaces/common";

import { Instructions } from "~baseComponents";
import { steps } from "~constants/mockData";

import { CardWrapperItem } from "../CardWrapperItem";

const InstructionsStory = ({ lang }: ILangProps) => (
  <CardWrapperItem>
    <div
      style={{
        padding: "10px",
        background: "#fff",
        borderRadius: "12px",
      }}
    >
      <Instructions instructions={steps} lang={lang} />
    </div>
  </CardWrapperItem>
);

const meta: Meta<typeof InstructionsStory> = {
  title: "BaseComponents/Instructions",
  component: InstructionsStory,
  argTypes: {
    lang: {
      control: { type: "radio" },
      options: ["ru", "kk", "en"],
    },
  },
  args: {
    lang: "ru",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
