import { fireEvent, render, screen } from "@testing-library/react";

import { ApplicationStatusMobile } from "~components";

describe("ApplicationStatusMobile", () => {
  it("(1) Should show details and close the mobile page", () => {
    const onClose = jest.fn();
    const setOpen = jest.fn();
    render(
      <ApplicationStatusMobile
        accordionTitle="Детали заявки"
        items={[{ id: "number", label: "Номер заявки", value: "123" }]}
        open
        setOpen={setOpen}
        close={{
          label: "Закрыть",
          ariaLabel: "Закрыть страницу",
          onClick: onClose,
        }}
        detailedStatus={<span>Документ</span>}
      />,
    );

    expect(screen.getByText("123")).toBeInTheDocument();
    expect(screen.getByTestId("AccordionWrapper_TITLE")).toHaveAttribute(
      "aria-label",
      "Детали заявки",
    );
    expect(
      screen.getByTestId("ApplicationStatusDetails_DETAILED_STATUS"),
    ).toHaveTextContent("Документ");
    expect(
      screen.getByTestId("ApplicationStatus_MobileClose_WRAPPER"),
    ).toBeInTheDocument();
    expect(
      screen.queryByTestId("ApplicationStatusInformError_WRAPPER"),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByTestId("Accordion_BUTTON"));
    fireEvent.click(screen.getByRole("button", { name: "Закрыть страницу" }));
    expect(setOpen).toHaveBeenCalledWith(false);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
