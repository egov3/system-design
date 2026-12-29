"use client";

import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { useState } from "react";
import { fn } from "storybook/internal/test";

import { Modal, RadioGroup, SelectBoxButton } from "../../baseComponents";
import { CardWrapperItem } from "../CardWrapperItem";

const meta = {
  title: "BaseComponents/SelectBoxButton",
  component: SelectBoxButton,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <CardWrapperItem>
        <div
          style={{
            height: "300px",
            width: "300px",
            display: "flex",
            alignContent: "center",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Story />
        </div>
      </CardWrapperItem>
    ),
  ],
  tags: ["autodocs"],
  args: { handleClick: fn() },
} satisfies Meta<typeof SelectBoxButton>;

export default meta;

type Story = StoryObj<typeof meta>;

const InteractiveSelectBoxButton = (
  args: typeof SelectBoxButtonPreselectedValue.args & {
    isPreselected: boolean;
  },
) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const radioGroupItems = [
    {
      label: "Документ, удостоверяющий личность для выезда за границу",
      value: "passport",
    },
    {
      label: "Удостоверение личности для использования внутри страны",
      value: "idCard",
    },
  ];
  const [selectedOption, setSelectedOption] = useState<string>(
    args.isPreselected ? radioGroupItems[0].value : "",
  );

  return (
    <>
      <SelectBoxButton
        labelText={args.labelText}
        disabled={args.disabled}
        error={args.error}
        hintText={args.hintText}
        modalValue={selectedOption}
        handleClick={() => {
          setIsOpen(!isOpen);
        }}
      />
      {isOpen && (
        <Modal
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          header={{
            title: "Выберите документ",
            isClosable: true,
          }}
          lang="ru"
          variant="small"
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "20px",
            }}
          >
            <RadioGroup
              radioGroupItems={radioGroupItems}
              setSelectedOption={(value: string) => {
                setSelectedOption(value);
                setIsOpen(!isOpen);
              }}
              selectedOption={selectedOption}
              name="Документы"
              legend="Выберите документ"
            />
          </div>
        </Modal>
      )}
    </>
  );
};

export const SelectBoxButtonPreselectedValue: Story = {
  args: {
    disabled: false,
    error: false,
    labelText: "Very long Select Box Button label text that might overflow",
  },
  render: (args) => (
    <InteractiveSelectBoxButton isPreselected={true} {...args} />
  ),
};

export const SelectBoxButtonWithError: Story = {
  args: {
    disabled: false,
    error: true,
    labelText: "Select Box Button",
  },
  render: (args) => (
    <InteractiveSelectBoxButton isPreselected={true} {...args} />
  ),
};

export const SelectBoxButtonWithHint: Story = {
  args: {
    disabled: false,
    labelText: "Select Box Button",
    hintText: "Hint text",
  },
  render: (args) => (
    <InteractiveSelectBoxButton isPreselected={true} {...args} />
  ),
};

export const SelectBoxButtonWithErrorHint: Story = {
  args: {
    disabled: false,
    error: true,
    labelText: "Select Box Button",
    hintText: "Error text",
  },
  render: (args) => (
    <InteractiveSelectBoxButton isPreselected={true} {...args} />
  ),
};

export const SelectBoxButtonEmptyValue: Story = {
  args: {
    disabled: false,
    error: false,
    labelText: "Select Box Button",
  },
  render: (args) => (
    <InteractiveSelectBoxButton isPreselected={false} {...args} />
  ),
};

export const SelectBoxButtonDisabled: Story = {
  args: {
    disabled: true,
    error: false,
    labelText: "Select Box Button",
  },
  render: (args) => (
    <InteractiveSelectBoxButton isPreselected={true} {...args} />
  ),
};
