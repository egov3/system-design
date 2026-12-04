import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { P3304CorrectionType } from "~components";
import { P3304_CORRECTION_TYPE_MOCK } from "~constants/mock/P3304/P3304CorrectionType";

import { CardWrapperItem } from "../../../CardWrapperItem";

const meta = {
  title: "Components/Services/P3304/P3304CorrectionType",
  component: P3304CorrectionType,
  args: {
    lang: "ru",
    groupLabel: P3304_CORRECTION_TYPE_MOCK.GROUP_LABEL,
    isNameChecked: false,
    isAddressChecked: false,
    cause: "",
    setIsNameChecked: fn(),
    setIsAddressChecked: fn(),
    setCause: fn(),
  },
  render: (args) => {
    const [, updateArgs] = useArgs();

    return (
      <CardWrapperItem>
        <P3304CorrectionType
          {...args}
          setIsNameChecked={(isNameChecked) => {
            args.setIsNameChecked(isNameChecked);
            updateArgs({ isNameChecked });
          }}
          setIsAddressChecked={(isAddressChecked) => {
            args.setIsAddressChecked(isAddressChecked);
            updateArgs({ isAddressChecked });
          }}
          setCause={(cause) => {
            args.setCause(cause);
            updateArgs({ cause });
          }}
        />
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof P3304CorrectionType>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
