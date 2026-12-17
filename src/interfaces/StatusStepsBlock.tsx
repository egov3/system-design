import type { IStatusStepItem } from "./StatusStepper";

export interface IStatusStepsBlockButton {
  label: string;
  ariaLabel?: string;
  disabled?: boolean;
  onClick: () => void;
}
export interface IStatusStepsBlockProps {
  steps: IStatusStepItem[];
  title: string;
  button?: IStatusStepsBlockButton;
  "aria-label"?: string;
  variant?: "small" | "smallMobile";
}
