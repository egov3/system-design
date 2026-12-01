import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";

import { Accordion, type TAccordionVariant } from "~baseComponents";

const TestWrapper = ({ variant }: { variant?: TAccordionVariant }) => {
  const [open, setOpen] = useState(false);
  return (
    <Accordion
      open={open}
      setOpen={setOpen}
      title={<>Accordion title</>}
      variant={variant}
    >
      Accordion Content
    </Accordion>
  );
};

describe("Accordion", () => {
  it("(1) Should toggle accordion when clicking on the header", () => {
    render(<TestWrapper />);

    const accordionHeader = screen.getByTestId("Accordion_BUTTON");
    const accordionContent = screen.getByTestId("Accordion_CONTENT");

    expect(accordionContent).toHaveClass("accordionContent--hidden");
    expect(accordionContent).toHaveAttribute("inert");
    expect(accordionHeader).toHaveAttribute("aria-expanded", "false");
    expect(accordionHeader).toHaveAttribute(
      "aria-controls",
      accordionContent.id,
    );
    expect(screen.getByTestId("Accordion_DIRECTION")).toBeInTheDocument();

    fireEvent.click(accordionHeader);

    expect(accordionContent).not.toHaveClass("accordionContent--hidden");
    expect(accordionContent).not.toHaveAttribute("inert");
    expect(accordionHeader).toHaveAttribute("aria-expanded", "true");
  });

  it("(2) Should switch plus and minus icons in the cell variant", () => {
    render(<TestWrapper variant="cell" />);

    expect(screen.getByTestId("Accordion_ICON_CLOSED")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.queryByTestId("Accordion_DIRECTION")).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId("Accordion_BUTTON"));

    expect(screen.getByTestId("Accordion_ICON_OPEN")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(
      screen.queryByTestId("Accordion_ICON_CLOSED"),
    ).not.toBeInTheDocument();
  });
});
