import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { Typography } from "~baseComponents";
import {
  NextStepComponent,
  ServiceStepCard,
  ServiceStepsContainer,
} from "~components";

const handleNextStepClick = fn();

const meta = {
  title: "Components/Services/ServiceStepsContainer",
  component: ServiceStepsContainer,
  parameters: { layout: "fullscreen" },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof ServiceStepsContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderMobileFrame: Story["render"] = (args) => (
  <div
    style={{
      width: 390,
      height: 700,
      margin: "0 auto",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
      borderRadius: 24,
      border: "1px solid var(--border-stroke-primary)",
      backgroundColor: "var(--surface-surface-1)",
    }}
  >
    <ServiceStepsContainer title={args.title} className={args.className}>
      <ServiceStepCard variant="mobile">{args.children}</ServiceStepCard>
      <NextStepComponent
        lang="ru"
        disabled={false}
        isMobile={true}
        handleNextStepClick={handleNextStepClick}
      />
    </ServiceStepsContainer>
  </div>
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

export const LongContent: Story = {
  args: {
    title:
      "Выдача сведений о состоянии здоровья из наркологической, психиатрической и противотуберкулёзной организаций",
    children: (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {Array.from({ length: 8 }, (_, idx) => (
          <Typography key={idx} fontClass="body1Regular" tag="p">
            Пункт {idx + 1}: длинный контент шага для проверки скролла и
            прижатия кнопки «Далее».
          </Typography>
        ))}
      </div>
    ),
  },
  render: renderMobileFrame,
};
