import type { ReactNode } from "react";

import { Typography } from "~baseComponents";
import { joinClasses } from "~utils/joinClasses";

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
}: IServiceStepsContainerProps) => {
  const trimmedTitle = title?.trim();

  return (
    <div
      className={joinClasses(styles.container, className)}
      data-testid="ServiceStepsContainer_WRAPPER"
    >
      {trimmedTitle && (
        <Typography
          className={styles.title}
          data-testid="ServiceStepsContainer_TITLE"
          fontClass="heading1"
          tag="h1"
        >
          {trimmedTitle}
        </Typography>
      )}
      <div className={styles.body} data-testid="ServiceStepsContainer_BODY">
        {children}
      </div>
    </div>
  );
};
