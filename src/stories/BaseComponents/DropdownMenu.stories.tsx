import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { EditIcon } from "@egov3/graphics/General/Edit";
import { TrashIcon } from "@egov3/graphics/General/Trash";
import { fn } from "storybook/test";

import { DropdownMenu } from "~baseComponents";

const meta = {
  title: "BaseComponents/DropdownMenu",
  component: DropdownMenu,
  parameters: { layout: "centered" },
  args: {
    items: [
      { icon: <EditIcon />, text: "Редактировать", onClick: fn() },
      { icon: <TrashIcon />, text: "Удалить", onClick: fn() },
    ],
  },
  argTypes: { items: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ width: 200 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DropdownMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDisabledItem: Story = {
  args: {
    items: [
      { icon: <EditIcon />, text: "Редактировать", onClick: fn() },
      { icon: <TrashIcon />, text: "Удалить", onClick: fn(), disabled: true },
    ],
  },
};
