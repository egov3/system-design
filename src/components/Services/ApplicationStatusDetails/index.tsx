import type { JSX } from "react";

import { CopyIcon } from "@egov3/graphics/General/Copy";

import { Typography } from "../../../baseComponents/Typography";
import styles from "./ApplicationStatusDetails.module.css";

export interface IApplicationStatusDetail {
  id: string;
  label: string;
  value: string;
  copy?: { label: string; onClick: () => void };
}

export interface IApplicationStatusDetailsProps {
  items: IApplicationStatusDetail[];
  paymentReceipt?: JSX.Element;
  detailedStatus?: JSX.Element;
}

export const ApplicationStatusDetails = ({
  items,
  paymentReceipt,
  detailedStatus,
}: IApplicationStatusDetailsProps) =>
  items.length || paymentReceipt || detailedStatus ? (
    <ul data-testid="ApplicationStatusDetails_LIST">
      {items.map(({ id, label, value, copy }) => {
        const content = (
          <>
            <Typography
              tag="span"
              fontClass="caption1Regular"
              className={styles.key}
              data-testid="ApplicationStatusDetails_KEY"
            >
              {label}
            </Typography>
            <Typography
              tag="span"
              fontClass="body2Regular"
              className={styles.value}
              data-testid="ApplicationStatusDetails_VALUE"
            >
              {value}
            </Typography>
          </>
        );

        return (
          <li
            key={id}
            data-testid="ApplicationStatusDetails_ITEM"
            className={styles.item}
          >
            {copy ? (
              <button
                aria-label={`${copy.label} ${value}`}
                className={styles.copyableValue}
                data-testid="ApplicationStatusDetails_COPY_BTN"
                onClick={copy.onClick}
                type="button"
              >
                <span>{content}</span>
                <CopyIcon
                  aria-hidden={true}
                  fill="var(--icon-secondary-color)"
                  width={20}
                  height={20}
                />
              </button>
            ) : (
              content
            )}
          </li>
        );
      })}
      {paymentReceipt && (
        <li
          className={styles.item}
          data-testid="ApplicationStatusDetails_PAYMENT_RECEIPT"
        >
          {paymentReceipt}
        </li>
      )}
      {detailedStatus && (
        <li
          className={styles.item}
          data-testid="ApplicationStatusDetails_DETAILED_STATUS"
        >
          {detailedStatus}
        </li>
      )}
    </ul>
  ) : null;
