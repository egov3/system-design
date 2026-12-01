import { Typography } from "../../../baseComponents/Typography";
import styles from "./StepHint.module.css";

export interface IStepHintProps {
  hints: string[];
}

export const StepHint = ({ hints }: IStepHintProps) => (
  <div className={styles.wrapper} data-testid="StepHint_WRAPPER">
    {hints.map((hint) => (
      <Typography
        key={hint}
        tag="p"
        fontClass="caption1Regular"
        className={styles.hint}
        data-testid="StepHint_TEXT"
      >
        {hint}
      </Typography>
    ))}
  </div>
);
