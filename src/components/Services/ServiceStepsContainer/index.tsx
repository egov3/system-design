import type { ReactNode } from "react";

import { joinClasses } from "~utils/joinClasses";

import { Typography } from "../../../baseComponents/Typography";
import styles from "./ServiceStepsContainer.module.css";

export interface IServiceStepsContainerProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

export const ServiceStepsContainer = ({
  children,
  className,
  title,
}: IServiceStepsContainerProps) => (
  <div
    className={joinClasses(styles.container, className)}
    data-testid="ServiceStepsContainer_WRAPPER"
  >
    {title && (
      <Typography
        className={styles.title}
        data-testid="ServiceStepsContainer_TITLE"
        fontClass="heading1"
        tag="h1"
      >
        {title}
      </Typography>
    )}
    <div className={styles.body} data-testid="ServiceStepsContainer_BODY">
      {children}
    </div>
  </div>
);
