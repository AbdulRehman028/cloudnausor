import { render, screen, fireEvent } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { ContactForm } from "../../src/components/ContactForm";
import { policies } from "../../src/content/policies";

// jsdom has no modal dialogs.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

describe("Policies", () => {
  it("has no placeholder text", () => {
    expect(JSON.stringify(policies)).not.toMatch(
      /operator|implementation|before launch/i,
    );
  });

  it.each(["Privacy Policy", "Terms of Service"])(
    "opens the %s over the form and keeps what was typed",
    (title) => {
      render(<ContactForm brand="cloudnausor" locale="en" />);
      const name = screen.getByLabelText("Your name");
      fireEvent.change(name, { target: { value: "Alex Martin" } });
      fireEvent.click(screen.getByRole("link", { name: title }));
      expect(screen.getByRole("dialog", { name: title })).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Back to the form" }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(name).toHaveValue("Alex Martin");
      expect(screen.getByRole("checkbox")).not.toBeChecked();
    },
  );
});
