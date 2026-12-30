import type { JSX } from "react";

import { Accordion } from "../../../baseComponents/Accordion";
import { Button } from "../../../baseComponents/Button";
import { Typography } from "../../../baseComponents/Typography";
import {
  ApplicationStatusDetails,
  type IApplicationStatusDetail,
} from "../ApplicationStatusDetails";
import styles from "./ApplicationStatusDesktop.module.css";

export interface IApplicationStatusDesktopProps {
  accordionTitle: string;
  heading: string;
  items: IApplicationStatusDetail[];
  paymentReceipt?: JSX.Element;
  detailedStatus?: JSX.Element;
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
  reportError: {
    description: string;
    label: string;
    ariaLabel: string;
    onClick: () => void;
  };
}

export const ApplicationStatusDesktop = ({
  accordionTitle,
  heading,
  items,
  paymentReceipt,
  detailedStatus,
  isOpen,
  onToggle,
  reportError,
}: IApplicationStatusDesktopProps) => (
  <div className={styles.card} data-testid="ApplicationStatusDesktop_CARD">
    <Accordion
      open={isOpen}
      setOpen={() => onToggle(!isOpen)}
      buttonClassName={styles.accordionButton}
      title={
        <Typography
          tag="span"
          fontClass="body1Medium"
          className={styles.accordionTitle}
          data-testid="ApplicationStatusDesktop_TITLE"
        >
          {accordionTitle}
        </Typography>
      }
    >
      <div
        className={styles.details}
        data-testid="ApplicationStatusDesktop_DETAILS"
      >
        <Typography
          tag="h1"
          fontClass="heading1"
          data-testid="ApplicationStatusDesktop_HEADING"
        >
          {heading}
        </Typography>
        <ApplicationStatusDetails
          items={items}
          paymentReceipt={paymentReceipt}
          detailedStatus={detailedStatus}
        />
      </div>
      <div
        className={styles.error}
        data-testid="ApplicationStatusDesktop_ERROR_WRAPPER"
      >
        <Typography
          tag="span"
          fontClass="caption1Regular"
          className={styles.errorText}
          data-testid="ApplicationStatusDesktop_ERROR_TEXT"
        >
          {reportError.description}
        </Typography>
        <Button
          className={styles.errorButton}
          aria-label={reportError.ariaLabel}
          size="small"
          variant="secondary"
          data-testid="ApplicationStatusDesktop_ERROR_BUTTON"
          onClick={reportError.onClick}
        >
          {reportError.label}
        </Button>
      </div>
    </Accordion>
  </div>
);
