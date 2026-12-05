import type { JSX } from "react";

import { joinClasses } from "~utils/joinClasses";

import styles from "./StepMessage.module.css";

export interface IStepMessageProps {
  illustration: JSX.Element;
  children: JSX.Element;
  button?: JSX.Element;
  isMobile?: boolean;
  className?: string;
  dataTestid?: string;
}

export const StepMessage = ({
  illustration,
  children,
  button,
  isMobile = false,
  className,
  dataTestid = "StepMessage_WRAPPER",
}: IStepMessageProps) => (
  <div
    className={joinClasses(
      styles.wrapper,
      isMobile && styles.mobile,
      className,
    )}
    data-testid={dataTestid}
  >
    {illustration}
    {children}
    {button}
  </div>
);
