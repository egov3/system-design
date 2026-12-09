import { InfoStrokeIcon } from "@egov3/graphics/General/InfoStroke";
import { useId, useState } from "react";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";
import { joinClasses } from "~utils/joinClasses";

import { CustomRadioButton } from "../../../../baseComponents/RadioGroup";
import { SearchBar } from "../../../../baseComponents/SearchBar";
import {
  Table,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeadCell,
  TableRow,
} from "../../../../baseComponents/Table";
import { Typography } from "../../../../baseComponents/Typography";
import styles from "./S022OfferTable.module.css";

export interface IS022OfferTableVacancy {
  id: string;
  organization: string;
  salary: string;
  educationLevel: string;
  workConditions: string;
  openedAt: string;
  ageRequirement: string;
  workNature: string;
}

export interface IS022OfferTableLesson {
  id: string;
  organization: string;
  learnForm: string;
  learnLanguage: string;
  openedAt: string;
}

export type TS022OfferTableType = "vacancies" | "lessons";

export interface IS022OfferTableSelection {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export interface IS022OfferTableProps extends ILangProps {
  type: TS022OfferTableType;
  vacancies: IS022OfferTableVacancy[];
  lessons: IS022OfferTableLesson[];
  isSearchable?: boolean;
  selection?: IS022OfferTableSelection;
}

type TS022OfferTableColumn = Exclude<
  keyof IS022OfferTableVacancy | keyof IS022OfferTableLesson,
  "id"
>;

type TS022OfferTableRow = Partial<Record<TS022OfferTableColumn, string>> &
  Pick<IS022OfferTableVacancy, "id" | "organization">;

const langDic = i18n.S022OfferTable;

const columnsByType: Record<TS022OfferTableType, TS022OfferTableColumn[]> = {
  vacancies: [
    "organization",
    "salary",
    "educationLevel",
    "workConditions",
    "openedAt",
    "ageRequirement",
    "workNature",
  ],
  lessons: ["organization", "learnForm", "learnLanguage", "openedAt"],
};

export const S022OfferTable = ({
  lang,
  type,
  vacancies,
  lessons,
  isSearchable = false,
  selection,
}: IS022OfferTableProps) => {
  const radioName = useId();
  const [query, setQuery] = useState<string>("");
  const columns = columnsByType[type];
  const rows: TS022OfferTableRow[] = { vacancies, lessons }[type];

  if (rows.length === 0) {
    return <TableEmpty description={langDic.empty[lang]} />;
  }

  const foundRows = rows.filter((row) =>
    row.organization.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className={styles.wrapper} data-testid="S022OfferTable_WRAPPER">
      {isSearchable && (
        <SearchBar
          lang={lang}
          variant="base"
          debounceDelay={0}
          handleOnChange={setQuery}
        />
      )}
      {foundRows.length === 0 && (
        <div className={styles.notFound} data-testid="S022OfferTable_NOT_FOUND">
          <div
            className={styles.notFoundIcon}
            data-testid="S022OfferTable_NOT_FOUND_ICON"
          >
            <InfoStrokeIcon
              width={32}
              height={32}
              fill="var(--icon-secondary-color)"
              aria-hidden="true"
            />
          </div>
          <Typography
            tag="span"
            fontClass="body2Regular"
            className={styles.notFoundText}
            data-testid="S022OfferTable_NOT_FOUND_TEXT"
          >
            {langDic.notFound[lang]}
          </Typography>
        </div>
      )}
      {foundRows.length > 0 && (
        <Table
          className={joinClasses(styles.table, styles[type])}
          wrapperClassName={styles.tableWrapper}
        >
          <TableHead>
            {selection && (
              <TableHeadCell
                className={joinClasses(styles.headCell, styles.radioCell)}
                isNoEllipsis={true}
              >
                {null}
              </TableHeadCell>
            )}
            {columns.map((column) => (
              <TableHeadCell
                key={column}
                className={joinClasses(styles.headCell, styles[column])}
                isNoEllipsis={true}
                fontClass="caption2Semibold"
              >
                {langDic[column][lang]}
              </TableHeadCell>
            ))}
          </TableHead>
          <tbody>
            {foundRows.map((row) => (
              <TableRow key={row.id}>
                {selection && (
                  <TableCell
                    cellClassName={styles.radioCell}
                    isNoEllipsis={true}
                  >
                    <CustomRadioButton
                      name={radioName}
                      label={row.organization}
                      value={row.id}
                      checked={row.id === selection.selectedId}
                      onChange={() => {
                        selection.onSelect(row.id);
                      }}
                      isLabelHidden={true}
                    />
                  </TableCell>
                )}
                {columns.map((column) => (
                  <TableCell
                    key={column}
                    fontClass="caption1Regular"
                    className={styles.cellText}
                    isNoEllipsis={true}
                  >
                    {row[column]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}
      {selection && (
        <Typography
          tag="span"
          fontClass="caption1Regular"
          className={styles.hint}
          data-testid="S022OfferTable_HINT"
        >
          {langDic.hint[lang]}
        </Typography>
      )}
    </div>
  );
};
