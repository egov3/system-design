import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

import { Accordion, Typography } from "~baseComponents";
import { ACCORDION_MOCK } from "~constants/mock/Accordion";

import { CardWrapperItem } from "../CardWrapperItem";

const meta = {
  title: "BaseComponents/Accordion",
  component: Accordion,
  argTypes: {
    variant: { control: "select", options: ["default", "cell"] },
    title: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: {
    open: false,
    setOpen: fn(),
    variant: "default",
    title: (
      <Typography fontClass="body1Regular" tag="span">
        {ACCORDION_MOCK.TITLE}
      </Typography>
    ),
    children: (
      <Typography fontClass="body2Regular" tag="p">
        {ACCORDION_MOCK.CONTENT}
      </Typography>
    ),
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            backgroundColor: "var(--default-white-color)",
            width: "600px",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
  render: (args) => {
    const [{ open }, updateArgs] = useArgs();

    return (
      <Accordion
        {...args}
        open={open}
        setOpen={() => {
          args.setOpen(!open);
          updateArgs({ open: !open });
        }}
      />
    );
  },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Cell: Story = { args: { variant: "cell" } };
