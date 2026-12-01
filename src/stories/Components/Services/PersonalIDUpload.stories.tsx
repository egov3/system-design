import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { PersonalIDUpload } from "../../../components/Services/PersonalIDUpload";
import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/PersonalIDUpload",
  component: PersonalIDUpload,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    photo: { table: { disable: true } },
    signature: { table: { disable: true } },
  },
  args: {
    lang: "ru",
    fileRequirements:
      "Допустимые форматы: JPG, JPEG, PNG. Максимальный размер файла: 5 МБ",
    reviewRequirements:
      "Перед загрузкой ознакомьтесь с @action<Требованиями к фотографии> и @action<Требованиями к образцу подписи>",
    photo: {
      image: "",
      requirements: {
        modalTitle: "Как сделать фото на удостоверение дома",
        title: "Требования к фотографии",
      },
    },
    signature: {
      image: "",
      requirements: {
        modalTitle: "Как сделать фото подписи дома",
        title: "Требования к образцу подписи",
      },
    },
  },
  render: (args) => {
    return (
      <CardWrapperItem>
        <div
          style={{
            width: "600px",
            padding: "16px",
            borderRadius: "12px",
            backgroundColor: "var(--page-color-background-white)",
          }}
        >
          <PersonalIDUpload {...args} />
        </div>
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof PersonalIDUpload>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
