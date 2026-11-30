import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { fn } from "storybook/test";

import { MobileDocumentViewer } from "~components";

const meta: Meta<typeof MobileDocumentViewer> = {
  title: "Components/MobileDocumentViewer",
  component: MobileDocumentViewer,
  parameters: { layout: "fullscreen", docs: { story: { height: "100vh" } } },
  tags: ["autodocs"],
  args: {
    title: "Документ заявки №101000000004945",
    backLabel: "Вернуться",
    onBack: fn(),
    share: { label: "Поделиться", onClick: fn() },
    isLoading: false,
    children: (
      <div
        style={{
          maxWidth: 595,
          minHeight: 840,
          margin: "auto",
          padding: 32,
          background: "white",
        }}
      >
        Содержимое документа
      </div>
    ),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = { args: { isLoading: true } };

export const WithoutShare: Story = { args: { share: undefined } };
