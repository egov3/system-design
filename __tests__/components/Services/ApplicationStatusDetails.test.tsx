import { fireEvent, render, screen } from "@testing-library/react";

import { ApplicationStatusDetails } from "~components";

describe("ApplicationStatusDetails", () => {
  it("(1) Should render request details without copy actions", () => {
    render(
      <ApplicationStatusDetails
        items={[
          { id: "number", label: "Номер заявки", value: "101000000004945" },
          { id: "recipient", label: "Получатель", value: "Иванов Иван" },
        ]}
      />,
    );

    expect(screen.getAllByTestId("ApplicationStatusDetails_ITEM")).toHaveLength(
      2,
    );
    expect(screen.getByText("101000000004945")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("(2) Should copy a value only when a copy action is provided", () => {
    const onCopy = jest.fn();
    render(
      <ApplicationStatusDetails
        items={[
          {
            id: "number",
            label: "Номер заявки",
            value: "101000000004945",
            copy: { label: "Скопировать номер заявки", onClick: onCopy },
          },
        ]}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Скопировать номер заявки 101000000004945",
      }),
    );
    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(
      screen.getByTestId("ApplicationStatusDetails_COPY_BTN"),
    ).toBeInTheDocument();
  });

  it("(3) Should wrap receipt and status documents as list items", () => {
    render(
      <ApplicationStatusDetails
        items={[]}
        paymentReceipt={<span>Квитанция</span>}
        detailedStatus={<span>Документ заявки</span>}
      />,
    );

    expect(
      screen.getByTestId("ApplicationStatusDetails_PAYMENT_RECEIPT"),
    ).toHaveTextContent("Квитанция");
    expect(
      screen.getByTestId("ApplicationStatusDetails_DETAILED_STATUS"),
    ).toHaveTextContent("Документ заявки");
  });

  it("(4) Should omit an empty details list", () => {
    render(<ApplicationStatusDetails items={[]} />);
    expect(
      screen.queryByTestId("ApplicationStatusDetails_LIST"),
    ).not.toBeInTheDocument();
  });
});
