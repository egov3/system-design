import type { JSX } from "react";

import { Typography } from "../../../baseComponents/Typography";
import styles from "./StepHint.module.css";

export interface IStepHintProps {
  hints: string[];
  button?: JSX.Element;
}

export const StepHint = ({ hints, button }: IStepHintProps) =>
  (hints.length > 0 || button) && (
    <div className={styles.wrapper} data-testid="StepHint_WRAPPER">
      <div className={styles.hints} data-testid="StepHint_HINTS">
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
      {button}
    </div>
  );
