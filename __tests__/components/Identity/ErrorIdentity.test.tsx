import { fireEvent, render, screen } from "@testing-library/react";

import { ErrorIdentity } from "~components";
import { i18n } from "~constants/i18n";

describe("ErrorIdentity component", () => {
  const defaultProps = {
    lang: "ru" as const,
    message: "Error message",
    onReturn: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it.each(["ru", "kk", "en"] as const)(
    "(1) Should render ErrorIdentity with correct language: %s",
    (lang) => {
      render(<ErrorIdentity {...defaultProps} lang={lang} />);

      expect(screen.getByTestId("ErrorIdentity_TITLE")).toHaveTextContent(
        i18n.ErrorIdentity.ErrorTitleAttention[lang],
      );
      expect(screen.getByTestId("ErrorIdentity_TEXT")).toHaveTextContent(
        defaultProps.message,
      );
      expect(screen.getByTestId("ErrorIdentityBtn_RETURN")).toHaveTextContent(
        i18n.ErrorIdentity.ErrorBtnReturn[lang],
      );
      expect(
        screen.getByTestId("InternetNotAvailableIllustration"),
      ).toBeInTheDocument();
    },
  );

  it("(2) Should omit an absent message and call onReturn on click", () => {
    render(<ErrorIdentity {...defaultProps} message={undefined} />);

    expect(screen.queryByTestId("ErrorIdentity_TEXT")).not.toBeInTheDocument();
    expect(defaultProps.onReturn).not.toHaveBeenCalled();
    fireEvent.click(screen.getByTestId("ErrorIdentityBtn_RETURN"));
    expect(defaultProps.onReturn).toHaveBeenCalledTimes(1);
  });
});
