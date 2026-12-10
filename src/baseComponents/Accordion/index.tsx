import { AddIcon } from "@egov3/graphics/General/Add";
import { ReduceIcon } from "@egov3/graphics/General/Reduce";
import { type Dispatch, type JSX, useId } from "react";

import { joinClasses } from "~utils/joinClasses";

import styles from "./Accordion.module.css";

export type TAccordionVariant = "default" | "cell";

export interface IAccordionProps {
  open: boolean;
  setOpen: Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactNode;
  title: JSX.Element;
  buttonClassName?: string;
  variant?: TAccordionVariant;
}

export const Accordion = ({
  open,
  setOpen,
  children,
  title,
  buttonClassName,
  variant = "default",
}: IAccordionProps) => {
  const contentId = useId();
  const isCell = variant === "cell";

  return (
    <>
      <button
        type="button"
        aria-controls={contentId}
        aria-expanded={open}
        data-testid="Accordion_BUTTON"
        className={joinClasses(
          styles.accordionBtn,
          buttonClassName,
          isCell && styles.cell,
        )}
        onClick={() => {
          setOpen(!open);
        }}
      >
        {title}
        {!isCell && (
          <svg
            className={styles.direction}
            data-testid="Accordion_DIRECTION"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            style={{
              transform: open ? "rotate(0.5turn)" : "none",
            }}
          >
            <path
              d="M9.99998 15.1933L2.45746 7.65162L3.63579 6.47329L9.99998 12.8366L16.3641 6.47329L17.5425 7.65162L9.99998 15.1933Z"
              fill="currentColor"
            />
          </svg>
        )}
        {isCell && open && (
          <ReduceIcon
            aria-hidden="true"
            className={styles.icon}
            data-testid="Accordion_ICON_OPEN"
            fill="currentColor"
          />
        )}
        {isCell && !open && (
          <AddIcon
            aria-hidden="true"
            className={styles.icon}
            data-testid="Accordion_ICON_CLOSED"
            fill="currentColor"
          />
        )}
      </button>
      <div
        data-testid="Accordion_CONTENT"
        id={contentId}
        inert={!open}
        className={joinClasses(
          styles.accordionContent,
          !open && styles[`accordionContent--hidden`],
        )}
      >
        <div className={styles.accordionContentInner}>{children}</div>
      </div>
    </>
  );
};
