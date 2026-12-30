import type { Dispatch, JSX, SetStateAction } from "react";

import { Accordion } from "../../../baseComponents/Accordion";
import { Button } from "../../../baseComponents/Button";
import { Typography } from "../../../baseComponents/Typography";
import {
  ApplicationStatusDetails,
  type IApplicationStatusDetail,
} from "../ApplicationStatusDetails";
import styles from "./ApplicationStatusMobile.module.css";

export interface IApplicationStatusMobileProps {
  accordionTitle: string;
  items: IApplicationStatusDetail[];
  paymentReceipt?: JSX.Element;
  detailedStatus?: JSX.Element;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  close: { label: string; ariaLabel: string; onClick: () => void };
}

export const ApplicationStatusMobile = ({
  accordionTitle,
  items,
  paymentReceipt,
  detailedStatus,
  open,
  setOpen,
  close,
}: IApplicationStatusMobileProps) => (
  <>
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
            <ApplicationStatusDetails
              items={items}
              paymentReceipt={paymentReceipt}
              detailedStatus={detailedStatus}
            />
          </div>
        </div>
      </Accordion>
    </div>
    <div
      className={styles.footer}
      data-testid="ApplicationStatus_MobileClose_WRAPPER"
    >
      <Button
        aria-label={close.ariaLabel}
        className={styles.closeButton}
        data-testid="ApplicationStatus_MobileClose_BTN"
        onClick={close.onClick}
        size="large"
        variant="secondary"
      >
        {close.label}
      </Button>
    </div>
  </>
);
