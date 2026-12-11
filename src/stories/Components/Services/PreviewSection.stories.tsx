import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { InputField } from "~baseComponents";
import { PreviewSection } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/PreviewSection",
  component: PreviewSection,
  parameters: {
    layout: "centered",
  },
  args: {
    lang: "ru",
    label: "Данные заявителя",
    onEdit: fn(),
    children: (
      <InputField
        id="PreviewSectionStory_iin"
        labelText="ИИН"
        value="123456789012"
        disabled={true}
      />
    ),
  },
  argTypes: {
    lang: { control: "inline-radio", options: ["ru", "kk", "en"] },
    children: { control: false },
  },
  render: (args) => (
    <CardWrapperItem>
      <div style={{ width: 620 }}>
        <PreviewSection {...args} />
      </div>
    </CardWrapperItem>
  ),
} satisfies Meta<typeof PreviewSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutEdit: Story = { args: { onEdit: undefined } };
