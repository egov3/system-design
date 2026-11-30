import { Typography } from "../../../baseComponents/Typography";
import styles from "./StepsLabel.module.css";

export interface IStepsLabelProps {
  label: string;
}

export const StepsLabel = ({ label }: IStepsLabelProps) => (
  <Typography
    tag="span"
    fontClass="subtitles2"
    className={styles.title}
    data-testid="StepsLabel_TITLE"
  >
    {label}
  </Typography>
);
