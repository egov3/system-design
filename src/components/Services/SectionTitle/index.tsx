import { Typography } from "../../../baseComponents/Typography";
import styles from "./SectionTitle.module.css";

export interface ISectionTitleProps {
  isMobile?: boolean;
  label: string;
}

export const SectionTitle = ({
  isMobile = false,
  label,
}: ISectionTitleProps) => (
  <Typography
    tag="span"
    fontClass={isMobile ? "caption1Medium" : "subtitles2"}
    className={styles.title}
    data-testid="SectionTitle_TEXT"
  >
    {label}
  </Typography>
);
