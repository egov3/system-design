import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { P3304CorrectionType } from "~components";
import { P3304_CORRECTION_TYPE_MOCK } from "~constants/mock/P3304/P3304CorrectionType";

import { CardWrapperItem } from "../../../CardWrapperItem";

const meta = {
  title: "Components/Services/P3304/P3304CorrectionType",
  component: P3304CorrectionType,
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
  },
  args: {
    lang: "ru",
    groupLabel: P3304_CORRECTION_TYPE_MOCK.GROUP_LABEL,
    isNameChecked: false,
    isAddressChecked: false,
    cause: "",
    onNameChange: fn(),
    onAddressChange: fn(),
    onCauseChange: fn(),
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    return (
      <CardWrapperItem>
        <div style={{ width: 600 }}>
          <P3304CorrectionType
            {...args}
            onNameChange={(isNameChecked) => {
              args.onNameChange(isNameChecked);
              updateArgs({ isNameChecked });
            }}
            onAddressChange={(isAddressChecked) => {
              args.onAddressChange(isAddressChecked);
              updateArgs({ isAddressChecked });
            }}
            onCauseChange={(cause) => {
              args.onCauseChange(cause);
              updateArgs({ cause });
            }}
          />
        </div>
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof P3304CorrectionType>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
