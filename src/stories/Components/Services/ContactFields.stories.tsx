import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/test";

import { ContactFields } from "~components";

import { CardWrapperItem } from "../../CardWrapperItem";

const meta = {
  title: "Components/Services/ContactFields",
  component: ContactFields,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    lang: { control: "select", options: ["ru", "kk", "en"] },
    phone: { table: { disable: true } },
    email: { table: { disable: true } },
    setPhone: { table: { disable: true } },
    setEmail: { table: { disable: true } },
    onPhoneFocusChange: { table: { disable: true } },
    onEmailFocusChange: { table: { disable: true } },
  },
  args: {
    lang: "ru",
    title: "Сведения о заявителе",
    phone: "",
    email: "",
    setPhone: fn(),
    setEmail: fn(),
    isPhoneError: false,
    phoneHintText: "",
    onPhoneFocusChange: fn(),
    isEmailError: false,
    emailHintText: "",
    onEmailFocusChange: fn(),
  },
  render: (args) => {
    const [phone, setPhone] = useState<string>("+7(777)123-45-67");
    const [email, setEmail] = useState<string>("");

    return (
      <CardWrapperItem>
        <div style={{ width: 400 }}>
          <ContactFields
            {...args}
            phone={phone}
            email={email}
            setPhone={(value) => {
              setPhone(value);
              args.setPhone(value);
            }}
            setEmail={(value) => {
              setEmail(value);
              args.setEmail(value);
            }}
          />
        </div>
      </CardWrapperItem>
    );
  },
} satisfies Meta<typeof ContactFields>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutTitle: Story = {
  args: { title: undefined },
};

export const WithErrors: Story = {
  args: {
    isPhoneError: true,
    phoneHintText: "Некорректный номер телефона",
    isEmailError: true,
    emailHintText: "Некорректный email",
  },
};
