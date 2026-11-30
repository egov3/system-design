import { Typography } from "../../../baseComponents/Typography";
import { type IUploadFileProps, UploadFile } from "../../UploadFile";
import styles from "./DocumentUpload.module.css";

export interface IDocumentUploadProps extends IUploadFileProps {
  description: string;
  hint: string;
}

export const DocumentUpload = ({
  description,
  hint,
  ...uploadFileProps
}: IDocumentUploadProps) => (
  <div className={styles.wrapper} data-testid="DocumentUpload_WRAPPER">
    <Typography
      tag="p"
      fontClass="body2Regular"
      className={styles.description}
      data-testid="DocumentUpload_DESCRIPTION"
    >
      {description}
    </Typography>
    <UploadFile {...uploadFileProps} />
    <Typography
      tag="p"
      fontClass="caption1Regular"
      className={styles.hint}
      data-testid="DocumentUpload_HINT"
    >
      {hint}
    </Typography>
  </div>
);
