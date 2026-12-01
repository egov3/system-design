import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { Typography } from "~baseComponents";
import { ServiceStepCard } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/ServiceStepCard",
  component: ServiceStepCard,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <Story />
      </CardWrapperItem>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof ServiceStepCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Typography fontClass="body1Regular" tag="p">
        Содержимое шага услуги (десктопный режим)
      </Typography>
    ),
  },
};

export const Mobile: Story = {
  args: {
    isMobile: true,
    children: (
      <>
        <Typography fontClass="subtitles2" tag="p">
          Выберите, на кого желаете заказать справку
        </Typography>
        <Typography fontClass="body1Regular" tag="p">
          На себя, на ребёнка или на опекаемого взрослого (старше 18 лет).
          Длинный текст для проверки переносов и отступов внутри мобильной
          карточки шага услуги.
        </Typography>
      </>
    ),
  },
};

export const MobilePlain: Story = {
  args: {
    isMobile: true,
    isPlain: true,
    children: (
      <Typography fontClass="body1Regular" tag="p">
        Пустое состояние без фона, тени и скругления
      </Typography>
    ),
  },
};
