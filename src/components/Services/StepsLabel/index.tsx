import { Typography } from "../../../baseComponents/Typography";
import styles from "./StepsLabel.module.css";

export interface IStepsLabelProps {
  isMobile?: boolean;
  label: string;
}

export const StepsLabel = ({ isMobile = false, label }: IStepsLabelProps) => (
  <Typography
    tag="span"
    fontClass={isMobile ? "caption1Medium" : "subtitles2"}
    className={styles.title}
    data-testid="StepsLabel_TITLE"
  >
    {label}
  </Typography>
);
