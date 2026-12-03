import { fireEvent, render, screen } from "@testing-library/react";

import { ContactFields } from "~components";

const title = "Сведения о заявителе";

describe("ContactFields", () => {
  it("(1) Should render the title with contact values and pass the entered values", () => {
    const setPhone = jest.fn();
    const setEmail = jest.fn();
    render(
      <ContactFields
        lang="ru"
        title={title}
        phone="+7(777)123-45-67"
        email=""
        setPhone={setPhone}
        setEmail={setEmail}
      />,
    );
    expect(screen.getByTestId("SectionTitle_TEXT")).toHaveTextContent(title);
    expect(screen.getByTestId("ContactFields_INPUT_PHONE")).toHaveValue(
      "+7(777)123-45-67",
    );
    fireEvent.change(screen.getByTestId("ContactFields_INPUT_PHONE"), {
      target: { value: "+7(777)123-45-68" },
    });
    fireEvent.change(screen.getByTestId("ContactFields_INPUT_EMAIL"), {
      target: { value: "test@egov.kz" },
    });

    expect(setPhone).toHaveBeenCalledWith("+7(777)123-45-68");
    expect(setEmail).toHaveBeenCalledWith("test@egov.kz");
  });

  it("(2) Should not render the title when it is not passed", () => {
    render(
      <ContactFields
        lang="ru"
        phone=""
        email=""
        setPhone={jest.fn()}
        setEmail={jest.fn()}
      />,
    );

    expect(screen.queryByTestId("SectionTitle_TEXT")).not.toBeInTheDocument();
  });
});
