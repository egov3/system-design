import type { IStatusStepItem } from "./StatusStepper";

export interface IStatusStepsBlockButton {
  label: string;
  ariaLabel?: string;
  disabled?: boolean;
  onClick: () => void;
}
export interface IStatusStepsBlockBaseProps {
  steps: IStatusStepItem[];
  title: string;
  button?: IStatusStepsBlockButton;
  "aria-label"?: string;
}

export interface IStatusStepsBlockDefaultProps {
  isSmall?: false;
  isMobile?: never;
}

export interface IStatusStepsBlockSmallProps {
  isSmall: true;
  isMobile?: boolean;
}

export type TStatusStepsBlockProps = IStatusStepsBlockBaseProps &
  (IStatusStepsBlockDefaultProps | IStatusStepsBlockSmallProps);
