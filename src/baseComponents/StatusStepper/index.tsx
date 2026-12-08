// src/baseComponents/StatusStepper/index.tsx

import { CheckIcon } from "@egov3/graphics/Basic/Check";
import { EditNoteIcon } from "@egov3/graphics/General/EditNote";
import { HourglassIcon } from "@egov3/graphics/General/Hourglass";
import { cloneElement, type ReactNode } from "react";

import type {
  IStatusStepItem,
  IStatusStepperProps,
  TStatusStepState,
} from "~interfaces/StatusStepper";

import { joinClasses } from "~utils/joinClasses";

import { Typography } from "../Typography";
import styles from "./StatusStepper.module.css";

type TCircleIcon = (props: {
  width: number;
  height: number;
  fill: string;
}) => ReactNode;

const circleMap: Record<TStatusStepState, { DefaultIcon: TCircleIcon }> = {
  completed: { DefaultIcon: CheckIcon },
  current: { DefaultIcon: HourglassIcon },
  error: { DefaultIcon: CheckIcon },
  pending: { DefaultIcon: HourglassIcon },
  default: { DefaultIcon: EditNoteIcon },
};

const StepIcon = ({
  step,
  isSmall,
}: {
  step: IStatusStepItem;
  isSmall: boolean;
}): ReactNode => {
  if (step.variant === "dot") {
    return (
      <span
        className={joinClasses(styles.dot, styles[step.state])}
        data-testid={`StatusStepper_MARKER_${step.state.toUpperCase()}_DOT`}
      />
    );
  }

  const { DefaultIcon } = circleMap[step.state];
  const size = isSmall ? 16 : 20;
  return (
    <span
      className={joinClasses(
        styles.circle,
        styles[step.state],
        isSmall && styles.circleIsSmall,
      )}
      data-testid={`StatusStepper_MARKER_${step.state.toUpperCase()}`}
    >
      {step.icon ? (
        cloneElement(step.icon, {
          fill: step.icon.props.fill ?? "currentColor",
        })
      ) : (
        <DefaultIcon width={size} height={size} fill="currentColor" />
      )}
    </span>
  );
};

export const StatusStepper = ({
  steps,
  isSmall = false,
  className,
  "aria-label": ariaLabel,
}: IStatusStepperProps): ReactNode => (
  <ol
    className={joinClasses(
      styles.layout,
      isSmall && styles.layoutIsSmall,
      className,
    )}
    data-testid="StatusStepper_ROOT"
    aria-label={ariaLabel}
  >
    {steps.map((step, index) => (
      <li
        key={step.id}
        className={joinClasses(styles.item, isSmall && styles.itemIsSmall)}
        data-testid="StatusStepper_ITEM"
        aria-current={step.state === "current" ? "step" : undefined}
      >
        <div
          className={styles.iconColumn}
          data-testid="StatusStepper_ICON_COLUMN"
        >
          {!isSmall && index > 0 && (
            <span
              data-testid="StatusStepper_CONNECTOR_TOP"
              className={joinClasses(
                styles.connectorTop,
                styles[steps[index - 1].state],
              )}
            />
          )}
          <StepIcon step={step} isSmall={isSmall} />
          {!isSmall && index < steps.length - 1 && (
            <span
              data-testid="StatusStepper_CONNECTOR_BOTTOM"
              className={joinClasses(
                styles.connectorBottom,
                styles[step.state],
              )}
            />
          )}
        </div>
        <div
          className={styles.textColumn}
          data-testid="StatusStepper_TEXT_COLUMN"
        >
          <Typography
            tag="span"
            fontClass={
              step.state === "default" ? "body2Regular" : "body2Medium"
            }
            className={styles.title}
            data-testid="StatusStepper_TITLE"
            aria-label={step.title}
          >
            {step.title}
          </Typography>
          {step.subtitle && (
            <Typography
              tag="span"
              fontClass="body2Regular"
              className={styles.subtitle}
              data-testid="StatusStepper_SUBTITLE"
              aria-label={step.subtitle}
            >
              {step.subtitle}
            </Typography>
          )}
        </div>
      </li>
    ))}
  </ol>
);
