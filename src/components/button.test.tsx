import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import Button from "./button";

test("renders button correctly", () => {
  const { getByText } = render(<Button />);
  const button = getByText("Click Me");
  expect(button).toBeInTheDocument();
  expect(button).toHaveClass("bg-blue-500 text-white py-2 px-4 rounded");
});
