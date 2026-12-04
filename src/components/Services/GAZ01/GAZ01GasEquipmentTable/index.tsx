import { AddIcon } from "@egov3/graphics/General/Add";
import { MoreIcon } from "@egov3/graphics/General/More";

import type { ILangProps } from "~interfaces/common";

import { i18n } from "~constants/i18n";

import { Button } from "../../../../baseComponents/Button";
import {
  Table,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "../../../../baseComponents/Table";
import styles from "./GAZ01GasEquipmentTable.module.css";

export interface IGAZ01GasEquipmentTableRow {
  id: string;
  equipment: string;
  type: string;
  quantity: string;
  gasConsumption: string;
}

export interface IGAZ01GasEquipmentTableProps extends ILangProps {
  rows: IGAZ01GasEquipmentTableRow[];
  onAdd: () => void;
  onRowAction?: (id: string) => void;
}

const langDic = i18n.GAZ01GasEquipmentTable;

const COLUMNS = ["equipment", "type", "quantity", "gasConsumption"] as const;

export const GAZ01GasEquipmentTable = ({
  lang,
  rows,
  onAdd,
  onRowAction,
}: IGAZ01GasEquipmentTableProps) => (
  <div className={styles.wrapper} data-testid="GAZ01GasEquipmentTable_WRAPPER">
    <Table>
      <TableHead>
        <TableHeadCell isNoEllipsis>{langDic.number[lang]}</TableHeadCell>
        {COLUMNS.map((column) => (
          <TableHeadCell key={column} isNoEllipsis>
            {langDic[column][lang]}
          </TableHeadCell>
        ))}
        <TableHeadCell align="center" isNoEllipsis>
          {langDic.actions[lang]}
        </TableHeadCell>
      </TableHead>
      <tbody>
        {rows.map((row, index) => (
          <TableRow key={row.id} className={styles.row}>
            <TableCell isNoEllipsis>{index + 1}</TableCell>
            {COLUMNS.map((column) => (
              <TableCell key={column} isNoEllipsis>
                {row[column]}
              </TableCell>
            ))}
            <TableCell align="center" isNoEllipsis>
              <Button
                variant="text"
                size="mini"
                isIcon
                aria-label={langDic.actions[lang]}
                data-testid={`GAZ01GasEquipmentTable_ACTION_${index}`}
                onClick={() => {
                  onRowAction?.(row.id);
                }}
              >
                <MoreIcon
                  width={36}
                  height={36}
                  fill="var(--icon-secondary-color)"
                  aria-hidden="true"
                />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
    <Button
      variant="text"
      size="medium"
      aria-label={langDic.addEntry[lang]}
      data-testid="GAZ01GasEquipmentTable_ADD_BTN"
      onClick={() => {
        onAdd();
      }}
    >
      <AddIcon width={20} height={20} fill="currentColor" aria-hidden="true" />
      {langDic.addEntry[lang]}
    </Button>
  </div>
);
