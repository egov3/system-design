import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import { PersonalIDUpload } from "../../../components/Services/PersonalIDUpload";
import photoSrc from "../../assets/photo.jpg";
import { CardWrapperItem } from "../../CardWrapperItem";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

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
      ratio: 3.5 / 4.5,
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
      ratio: 5 / 1.33,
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
    const [photoError, setPhotoError] = useState("");
    const [signatureError, setSignatureError] = useState("");
    const checkFile = (file: File, setError: (error: string) => void) => {
      const isValid = file.size <= MAX_FILE_SIZE;
      setError(isValid ? "" : "Размер файла превышает 5 МБ.");
      return isValid;
    };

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
              error: photoError || args.photo.error,
              onFileSelect: (file) => checkFile(file, setPhotoError),
              onChange: (image) => {
                setPhoto(image);
                args.photo.onChange(image);
              },
            }}
            signature={{
              ...args.signature,
              image: signature,
              error: signatureError || args.signature.error,
              onFileSelect: (file) => checkFile(file, setSignatureError),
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

export const WithErrors: Story = {
  args: {
    photo: { ...meta.args.photo, error: "Размер файла превышает 5 МБ." },
    signature: {
      ...meta.args.signature,
      error: "Недопустимый формат файла. Загрузите JPG, JPEG или PNG.",
    },
  },
};
