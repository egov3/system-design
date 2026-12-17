import "./styles";

export * from "./baseComponents";
export * from "./components";

export type {
  ICalendarDayCell,
  ICalendarPeriod,
  IDateItem,
  IHTMLAttributesDataProps,
  ILangGeneric,
  ILangProps,
  INotificationData,
  IPeriodKeys,
  IPersonalIDTemplateProps,
  IPersonalIDUserData,
  ISelectedPeriod,
  IServiceCardComponentProps,
  IStatusStepItem,
  IStatusStepperProps,
  IStatusStepsBlockButton,
  IStatusStepsBlockProps,
  IStrictSelectedPeriod,
  TCalendarMode,
  TNotificationType,
  TPageOwner,
  TPeriodKeys,
  TServiceCardVariant,
  TStatusStepIcon,
  TStatusStepState,
  TTimeUnit,
} from "./interfaces";
// TODO: когда создаем коммит, линтер не срабатывает,
// TODO: test:unit:coverage не срабатывает
