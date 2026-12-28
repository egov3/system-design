import type { Dispatch, SetStateAction } from "react";

import { AngryIcon } from "@egov3/graphics/Emoji/Angry";
import { FrowningIcon } from "@egov3/graphics/Emoji/Frowning";
import { GrinIcon } from "@egov3/graphics/Emoji/Grin";
import { NeutralIcon } from "@egov3/graphics/Emoji/Neutral";
import { SmileIcon } from "@egov3/graphics/Emoji/Smile";
import { CloseIcon } from "@egov3/graphics/General/Close";

import type { ILangProps } from "~interfaces/common";

import {
  BottomSheet,
  Button,
  Label,
  Overlay,
  TextareaField,
  Typography,
} from "~baseComponents";
import { i18n } from "~constants/i18n";

import styles from "./Feedback.module.css";

export interface IFeedbackProps extends ILangProps {
  onAction: () => void;
  rating: number;
  setRating: Dispatch<SetStateAction<number>>;
  setOpen: Dispatch<SetStateAction<boolean>>;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  isMobile?: boolean;
}

export const Feedback = ({
  onAction,
  value,
  onChange,
  lang,
  rating,
  setRating,
  setOpen,
  isMobile = false,
}: IFeedbackProps) => {
  const langDic = i18n.Feedback;

  const getEmojiColor = (emojiRating: number) => {
    if (rating !== emojiRating) return "var(--icon-tertiary)";

    switch (emojiRating) {
      case 1:
        return "var(--icon-error-color)";
      case 2:
        return "var(--icon-warning-color)";
      case 3:
        return "var(--icon-accent-color)";
      case 4:
      case 5:
        return "var(--icon-success)";
    }
  };

  const handleEmojiClick = (emojiRating: number) => {
    setRating(emojiRating);
  };

  const ratingContent = (
    <div data-testid="Feedback_RATING_CONTENT" className={styles.content}>
      <div data-testid="Feedback_ICONS" className={styles.icons}>
        <AngryIcon
          className={styles.icon}
          fill={getEmojiColor(1)}
          data-color={getEmojiColor(1)}
          aria-label={langDic.AngryEmoji[lang]}
          onClick={() => {
            handleEmojiClick(1);
          }}
        />
        <FrowningIcon
          className={styles.icon}
          fill={getEmojiColor(2)}
          data-color={getEmojiColor(2)}
          aria-label={langDic.FrowningEmoji[lang]}
          onClick={() => {
            handleEmojiClick(2);
          }}
        />
        <NeutralIcon
          className={styles.icon}
          fill={getEmojiColor(3)}
          data-color={getEmojiColor(3)}
          aria-label={langDic.NeutralEmoji[lang]}
          onClick={() => {
            handleEmojiClick(3);
          }}
        />
        <SmileIcon
          className={styles.icon}
          fill={getEmojiColor(4)}
          data-color={getEmojiColor(4)}
          aria-label={langDic.SmileEmoji[lang]}
          onClick={() => {
            handleEmojiClick(4);
          }}
        />
        <GrinIcon
          className={styles.icon}
          fill={getEmojiColor(5)}
          data-color={getEmojiColor(5)}
          aria-label={langDic.GrinEmoji[lang]}
          onClick={() => {
            handleEmojiClick(5);
          }}
        />
      </div>
      <Typography
        tag="span"
        fontClass="caption2Regular"
        className={styles.text}
        data-testid="Feedback_DESCRIPTION"
        aria-label={langDic.DescriptionText[lang]}
      >
        {langDic.DescriptionText[lang]}
      </Typography>
    </div>
  );

  const feedbackContent = (
    <>
      <Label
        variant="small"
        isSpaced
        text={langDic.TitleFeedback[lang]}
        className={isMobile ? styles.mobileLabel : undefined}
      />
      <div className={styles.content} data-testid="Feedback_CONTENT_INPUT">
        <TextareaField
          id="serviceFeedbackInput"
          aria-label={langDic.InputAriaLabel[lang]}
          labelText={langDic.InputLabel[lang]}
          value={value}
          onChange={onChange}
        />
        <Button
          size="large"
          className={styles.button}
          onClick={onAction}
          data-testid="Feedback_BTN"
        >
          {langDic.SendButton[lang]}
        </Button>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <BottomSheet
        lang={lang}
        title={langDic.TitleRating[lang]}
        setIsOpen={setOpen}
        variant="small"
        classNames={{ title: styles.mobileTitle }}
      >
        <div data-testid="Feedback_WRAP">
          {ratingContent}
          {feedbackContent}
        </div>
      </BottomSheet>
    );
  }

  return (
    <Overlay className={styles.overlayModalFix}>
      <div data-testid="Feedback_WRAP" className={styles.wrap}>
        <div data-testid="Feedback_WRAP_RATING" className={styles.card}>
          <Label
            variant="big"
            isSpaced
            text={langDic.TitleRating[lang]}
            Icon={CloseIcon}
            onAction={() => {
              setOpen(false);
            }}
          />
          {ratingContent}
        </div>
        <div data-testid="Feedback_WRAP_INPUT" className={styles.card}>
          {feedbackContent}
        </div>
      </div>
    </Overlay>
  );
};
