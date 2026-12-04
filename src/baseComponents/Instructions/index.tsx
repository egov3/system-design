import type { ILangGeneric, ILangProps } from "~interfaces/common";

import { joinClasses } from "~utils/joinClasses";

import { Typography } from "../Typography";
import styles from "./Instructions.module.css";

export interface IInstructionsProps extends ILangProps {
  instructions: ILangGeneric<string>[];
  className?: string;
}

export const Instructions = ({
  instructions,
  lang,
  className,
}: IInstructionsProps) => (
  <ol
    className={joinClasses(styles.accordionBody, className)}
    data-testid="InstructionsOrder_LIST"
  >
    {instructions.map((item, index) => (
      <li
        className={styles.listItem}
        data-testid="InstructionsList_ITEMS"
        key={item[lang]}
      >
        <div className={styles.blockItem} data-testid="InstructionsBlock_ITEM">
          <div
            className={styles.itemNumber}
            data-testid="InstructionsItem_NUMBER"
          >
            {index + 1}
          </div>
          <div
            className={styles.itemLine}
            data-testid="InstructionsList_LINE"
          />
        </div>
        <Typography
          aria-label={item[lang]}
          tag="span"
          fontClass="body2Regular"
          className={styles.itemDescription}
          data-testid="InstructionsListItem_TEXT"
        >
          {item[lang]}
        </Typography>
      </li>
    ))}
  </ol>
);
