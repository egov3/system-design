import {
  type IRadioGroupItem,
  RadioGroup,
  type TRadioGroupDirection,
} from "../../../baseComponents/RadioGroup";
import { SectionTitle } from "../SectionTitle";
import styles from "./RadioQuestion.module.css";

export interface IRadioQuestionProps {
  name: string;
  question: string;
  items: IRadioGroupItem[];
  selected: string | null;
  onChange?: (value: string) => void;
  direction?: TRadioGroupDirection;
  isMobile?: boolean;
  isDisabled?: boolean;
}

export const RadioQuestion = ({
  name,
  question,
  items,
  selected,
  onChange,
  direction,
  isMobile = false,
  isDisabled = false,
}: IRadioQuestionProps) => (
  <div className={styles.wrapper} data-testid="RadioQuestion_WRAPPER">
    <SectionTitle isMobile={isMobile} label={question} />
    <RadioGroup
      name={name}
      direction={direction}
      legend={question}
      radioGroupItems={items}
      selectedOption={selected ?? ""}
      setSelectedOption={(value) => {
        onChange?.(value);
      }}
      disabled={isDisabled || !onChange}
    />
  </div>
);
