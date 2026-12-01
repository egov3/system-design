import type { ReactNode } from "react";

import { joinClasses } from "~utils/joinClasses";

import styles from "./ServiceStepCard.module.css";

export interface IServiceStepCardProps {
  children: ReactNode;
  className?: string;
  isMobile?: boolean;
  isPlain?: boolean;
}

export const ServiceStepCard = ({
  children,
  className,
  isMobile = false,
  isPlain = false,
}: IServiceStepCardProps) => (
  <div
    className={joinClasses(
      isMobile ? styles.mobileStepCard : styles.stepContent,
      isMobile && isPlain && styles.plain,
      className,
    )}
    data-testid="ServiceStepCard_WRAPPER"
  >
    {children}
  </div>
);
