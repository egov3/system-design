import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { DownloadIcon } from "@egov3/graphics/General/Download";
import { EditIcon } from "@egov3/graphics/General/Edit";
import { MoreIcon } from "@egov3/graphics/General/More";
import { TrashIcon } from "@egov3/graphics/General/Trash";
import { fn } from "storybook/test";

import { DropdownMenuAction } from "../../baseComponents/DropdownMenuAction";
import { CardWrapperItem } from "../CardWrapperItem";

const meta = {
  title: "BaseComponents/DropdownMenuAction",
  component: DropdownMenuAction,
  parameters: { layout: "centered" },
  args: {
    icon: <MoreIcon />,
    ariaLabel: "Действия",
    items: [
      { icon: <EditIcon />, text: "Редактировать", onClick: fn() },
      { icon: <TrashIcon />, text: "Удалить", onClick: fn() },
    ],
    disabled: false,
  },
  argTypes: { icon: { control: false }, items: { control: false } },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div style={{ display: "flex", justifyContent: "end", width: 240 }}>
          <div style={{ height: 120 }}>
            <Story />
          </div>
        </div>
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof DropdownMenuAction>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = { args: { disabled: true } };

export const WithLongAndDisabledItems: Story = {
  args: {
    items: [
      {
        icon: <DownloadIcon />,
        text: "Скачать документ в формате PDF с подписью",
        onClick: fn(),
      },
      { icon: <TrashIcon />, text: "Удалить", onClick: fn(), disabled: true },
    ],
  },
};
