import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import { PersonalIDUpload } from "../../../components/Services/PersonalIDUpload";
import photoSrc from "../../assets/photo.jpg";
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
    accept: ".jpg,.jpeg,.png,image/jpeg,image/png",
    fileRequirements:
      "Допустимые форматы: JPG, JPEG, PNG. Максимальный размер файла: 5 МБ",
    reviewRequirements:
      "Перед загрузкой ознакомьтесь с @action<Требованиями к фотографии> и @action<Требованиями к образцу подписи>",
    photo: {
      buttonLabel: "Загрузить фото",
      image: "",
      requirements: {
        modalTitle: "Как сделать фото на удостоверение дома",
        title: "Требования к фотографии",
        items: ["Фон однотонный, светлый", "Лицо смотрит прямо в камеру"],
        imageSrc: photoSrc,
      },
      onFileSelect: fn(() => true),
      onChange: fn(),
    },
    signature: {
      buttonLabel: "Загрузить образец подписи",
      image: "",
      requirements: {
        modalTitle: "Как сделать фото подписи дома",
        title: "Требования к образцу подписи",
        items: ["Подпись на белом листе", "Ручка с черными чернилами"],
        imageSrc: photoSrc,
      },
      onFileSelect: fn(() => true),
      onChange: fn(),
    },
  },
  render: (args) => {
    const [photo, setPhoto] = useState("");
    const [signature, setSignature] = useState("");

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
          <PersonalIDUpload
            {...args}
            photo={{
              ...args.photo,
              image: photo,
              onChange: (image) => {
                setPhoto(image);
                args.photo.onChange(image);
              },
            }}
            signature={{
              ...args.signature,
              image: signature,
              onChange: (image) => {
                setSignature(image);
                args.signature.onChange(image);
              },
            }}
          />
        </div>
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof PersonalIDUpload>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
