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
}: IServiceStepCardProps) => {
  let cardClass = styles.stepContent;
  if (isMobile) {
    cardClass = isPlain ? styles.plain : styles.mobileStepCard;
  }

  return (
    <div
      className={joinClasses(cardClass, className)}
      data-testid="ServiceStepCard_WRAPPER"
    >
      {children}
    </div>
  );
};
