import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { Typography } from "~baseComponents";
import { ServiceStepCard } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/ServiceStepCard",
  component: ServiceStepCard,
  parameters: { layout: "fullscreen" },
  argTypes: { children: { control: false } },
  decorators: [
    (Story, { args }) =>
      (args.variant ?? "default") === "default" ? (
        <CardWrapperItem>
          <Story />
        </CardWrapperItem>
      ) : (
        <div
          style={{
            backgroundColor: "var(--surface-surface-1)",
            padding: "16px 0",
          }}
        >
          <Story />
        </div>
      ),
  ],
} satisfies Meta<typeof ServiceStepCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: { layout: "padded" },
  args: {
    variant: "default",
    children: (
      <Typography fontClass="body1Regular" tag="p">
        Содержимое шага услуги (десктопный режим)
      </Typography>
    ),
  },
};

export const Mobile: Story = {
  args: {
    variant: "mobile",
    children: (
      <>
        <Typography fontClass="subtitles2" tag="p">
          Выберите, на кого желаете заказать справку
        </Typography>
        <Typography fontClass="body1Regular" tag="p">
          На себя, на ребёнка или на опекаемого взрослого (старше 18 лет).
        </Typography>
      </>
    ),
  },
};

export const MobilePlain: Story = {
  args: {
    variant: "mobilePlain",
    children: (
      <Typography fontClass="body1Regular" tag="p">
        Пустое состояние без фона, тени и скругления
      </Typography>
    ),
  },
};
