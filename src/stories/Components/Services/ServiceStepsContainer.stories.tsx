import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { Typography } from "~baseComponents";
import { NextStepComponent, ServiceStepsContainer } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/ServiceStepsContainer",
  component: ServiceStepsContainer,
  parameters: { layout: "centered" },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof ServiceStepsContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderMobileFrame: Story["render"] = (args) => (
  <CardWrapperItem>
    <div
      style={{
        width: "375px",
        height: "360px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--surface-surface-1)",
        borderRadius: "12px",
      }}
    >
      <ServiceStepsContainer title={args.title} className={args.className}>
        <div
          style={{
            margin: "0 16px",
            padding: "16px",
            borderRadius: "12px",
            backgroundColor: "var(--surface-surface-2)",
          }}
        >
          {args.children}
        </div>
        <NextStepComponent
          lang="ru"
          disabled={false}
          isMobile={true}
          handleNextStepClick={fn()}
        />
      </ServiceStepsContainer>
    </div>
  </CardWrapperItem>
);

export const Default: Story = {
  args: {
    title: "Справки из наркологии, психиатрии и тубдиспансера",
    children: (
      <Typography fontClass="body1Regular" tag="p">
        Контент шага услуги
      </Typography>
    ),
  },
  render: renderMobileFrame,
};

export const WithoutTitle: Story = {
  args: {
    children: (
      <Typography fontClass="body1Regular" tag="p">
        Контент шага без заголовка
      </Typography>
    ),
  },
  render: renderMobileFrame,
};
