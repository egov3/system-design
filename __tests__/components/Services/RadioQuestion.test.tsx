import { render, screen } from "@testing-library/react";

import { RadioQuestion } from "~components";

const question = "Кем вы приходитесь умершему?";
const items = [
  { value: "parent", label: "Родитель" },
  { value: "child", label: "Ребенок" },
];

describe("RadioQuestion", () => {
  it("(1) Should render the question and every option", () => {
    render(
      <RadioQuestion
        name="relation"
        question={question}
        items={items}
        selected={null}
        onChange={jest.fn()}
      />,
    );
    expect(screen.getByTestId("SectionTitle_TEXT")).toHaveTextContent(question);
    expect(screen.getByRole("radio", { name: "Родитель" })).not.toBeChecked();
    expect(screen.getByRole("radio", { name: "Ребенок" })).not.toBeChecked();
  });
});
