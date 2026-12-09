import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { EgovSmsIllustration } from "@egov3/graphics/IllustrationImg/EgovSmsIllustration";
import { fn } from "storybook/test";

import { IllustratedInstructions } from "~components";
import { steps } from "~constants/mockData";

import { CardWrapperItem } from "../../CardWrapperItem";

const buttonTexts = {
  ru: "Ввести код из eGov Mobile",
  kk: "eGov Mobile-дан кодты енгізіңіз",
  en: "Enter the code from eGov Mobile",
};

const meta = {
  title: "Components/Services/IllustratedInstructions",
  component: IllustratedInstructions,
  argTypes: {
    illustration: { control: false },
    buttonText: { control: false },
    lang: { control: { type: "radio" }, options: ["ru", "kk", "en"] },
  },
  args: {
    illustration: <EgovSmsIllustration />,
    instructions: steps,
    buttonText: buttonTexts.ru,
    lang: "ru",
    onButtonClick: fn(),
  },
  render: (args) => (
    <IllustratedInstructions {...args} buttonText={buttonTexts[args.lang]} />
  ),
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            background: "var(--page-color-background-white)",
            borderRadius: "12px",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
} satisfies Meta<typeof IllustratedInstructions>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const DisabledButton: Story = { args: { isButtonDisabled: true } };
export const AlignedCenter: Story = { args: { isAlignedCenter: true } };
