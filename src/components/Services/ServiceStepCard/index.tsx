import type { ReactNode } from "react";

import { joinClasses } from "~utils/joinClasses";

import styles from "./ServiceStepCard.module.css";

export interface IServiceStepCardProps {
  children: ReactNode;
  className?: string;
  isMobile?: boolean;
}

export const ServiceStepCard = ({
  children,
  className,
  isMobile = false,
}: IServiceStepCardProps) => (
  <div
    className={joinClasses(
      isMobile ? styles.mobileStepCard : styles.stepContent,
      className,
    )}
    data-testid="ServiceStepCard_WRAPPER"
  >
    {children}
  </div>
);
