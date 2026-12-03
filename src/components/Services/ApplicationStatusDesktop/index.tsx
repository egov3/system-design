import type { Dispatch, JSX, SetStateAction } from "react";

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
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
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
  open,
  setOpen,
  reportError,
}: IApplicationStatusDesktopProps) => (
  <div className={styles.card} data-testid="AccordionWrapper_STEPS">
    <Accordion
      open={open}
      setOpen={setOpen}
      title={
        <Typography
          tag="span"
          fontClass="body1Medium"
          className={styles.accordionTitle}
          data-testid="AccordionWrapper_TITLE"
          aria-label={accordionTitle}
        >
          {accordionTitle}
        </Typography>
      }
    >
      <div data-testid="ApplicationStatusService_BODY">
        <div
          className={styles.details}
          data-testid="ApplicationStatusRequest_DETAILS"
        >
          <Typography
            tag="h1"
            fontClass="heading1"
            data-testid="ApplicationStatusRequestDetails_CONTENT"
            aria-label={heading}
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
          data-testid="ApplicationStatusInformError_WRAPPER"
        >
          <Typography
            tag="span"
            fontClass="caption1Regular"
            className={styles.errorText}
            data-testid="ApplicationStatusInformError_TEXT"
            aria-label={reportError.description}
          >
            {reportError.description}
          </Typography>
          <div data-testid="ApplicationStatusInformErrorBtn_WRAP">
            <Button
              aria-label={reportError.ariaLabel}
              size="small"
              variant="secondary"
              data-testid="ApplicationStatusInformError_BTN"
              onClick={reportError.onClick}
            >
              <span
                className={styles.buttonText}
                data-testid="ApplicationStatusInformErrorBtn_TEXT"
                aria-label={reportError.label}
              >
                {reportError.label}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </Accordion>
  </div>
);
