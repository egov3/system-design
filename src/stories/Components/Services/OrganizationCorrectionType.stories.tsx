import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { OrganizationCorrectionType } from "~components";
import { ORGANIZATION_CORRECTION_TYPE_MOCK } from "~constants/mock/OrganizationCorrectionType";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/OrganizationCorrectionType",
  component: OrganizationCorrectionType,
  args: {
    lang: "ru",
    legend: ORGANIZATION_CORRECTION_TYPE_MOCK.LEGEND,
    isNameChecked: false,
    isAddressChecked: false,
    cause: "",
    setIsNameChecked: fn(),
    setIsAddressChecked: fn(),
    setCause: fn(),
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <Story />
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof OrganizationCorrectionType>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
