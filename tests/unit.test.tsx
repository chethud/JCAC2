// @vitest-environment jsdom
import { expect, it } from "vitest";
import { day, active, fetchItems } from "../src/data";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Events } from "../src/sections";
it("uses India midnight", () =>
  expect(day(new Date("2026-01-01T18:30Z"))).toBe("2026-01-02"));
it("excludes expired events and filters", async () => {
  const [event] = (await fetchItems()).filter((a) => a.kind === "events");
  const past = { ...event, category:"Music", starts: "2020-01-01T00:00Z" };
  expect(active(past)).toBe(false);
  render(
    <MemoryRouter>
      <Events
        mode="events"
        items={[
          past,
          { ...event, title: "Future", starts: "2099-01-01T00:00Z" },
        ]}
      />
    </MemoryRouter>,
  );
  expect(screen.queryByText(event.title)).toBeNull();
  expect(screen.getByText("Future")).toBeTruthy();
  fireEvent.click(screen.getByText("Music"));
  expect(screen.queryByText("Future")).toBeNull();
});
import { Upcoming } from "../src/Heritage";
it("lists only the next three experiences in chronological order", async () => {
  const event = (await fetchItems()).find((a) => a.kind === "events")!;
  const entries = [5, 1, 4, 2].map((day) => ({
    ...event,
    slug: "test-" + day,
    title: "Test " + day,
    starts: "2099-05-0" + day + "T13:00:00+05:30",
  }));
  const { container } = render(
    <MemoryRouter>
      <Upcoming events={[event, ...entries]} />
    </MemoryRouter>,
  );
  expect(
    [...container.querySelectorAll(".h-event h3")].map((h) => h.textContent),
  ).toEqual(["Test 1", "Test 2", "Test 4"]);
});

