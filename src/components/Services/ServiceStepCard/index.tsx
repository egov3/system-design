import type { ReactNode } from "react";

import { joinClasses } from "~utils/joinClasses";

import styles from "./ServiceStepCard.module.css";

export type TServiceStepCardVariant = "default" | "mobile" | "mobilePlain";

export interface IServiceStepCardProps {
  children: ReactNode;
  className?: string;
  variant?: TServiceStepCardVariant;
}

const variantClasses: Record<TServiceStepCardVariant, string> = {
  default: styles.stepContent,
  mobile: styles.mobileStepCard,
  mobilePlain: styles.plain,
};

export const ServiceStepCard = ({
  children,
  className,
  variant = "default",
}: IServiceStepCardProps) => (
  <div
    className={joinClasses(variantClasses[variant], className)}
    data-testid="ServiceStepCard_WRAPPER"
  >
    {children}
  </div>
);
