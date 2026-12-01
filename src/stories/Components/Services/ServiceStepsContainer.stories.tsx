import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/internal/test";

import { Typography } from "~baseComponents";
import { NextStepComponent, ServiceStepsContainer } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/ServiceStepsContainer",
  component: ServiceStepsContainer,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof ServiceStepsContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Справки из наркологии, психиатрии и тубдиспансера",
    children: (
      <Typography fontClass="body1Regular" tag="p">
        Контент шага услуги
      </Typography>
    ),
  },
  render: (args) => (
    <CardWrapperItem>
      <div
        style={{
          width: "375px",
          height: "360px",
          overflowY: "auto",
          display: "flex",
          backgroundColor: "#f5f7fa",
          borderRadius: "12px",
        }}
      >
        <ServiceStepsContainer title={args.title}>
          <div
            style={{
              margin: "0 16px",
              padding: "16px",
              borderRadius: "12px",
              backgroundColor: "#fff",
            }}
          >
            {args.children}
          </div>
          <NextStepComponent
            lang="ru"
            disabled={false}
            isMobile
            handleNextStepClick={fn()}
          />
        </ServiceStepsContainer>
      </div>
    </CardWrapperItem>
  ),
};
