import { expect, it } from "vitest";
import { cloudHome } from "../../src/content/cloudnausor";
import {
  clientDayInIndia,
  formatDuration,
  formatHour,
  sharedSpan,
  zoneOffset,
} from "../../src/lib/working-day";

const overlap = (start: number, offset: number) =>
  sharedSpan({ start, length: 9 }, clientDayInIndia(offset))?.length ?? 0;

it("calculates shared working hours across time zones", () => {
  expect(overlap(9, 0)).toBe(3.5);
  expect(overlap(11, 0)).toBe(5.5);
  expect(overlap(9, 1)).toBe(4.5);
  expect(overlap(9, 4)).toBe(7.5);
  expect(overlap(9, 8)).toBe(6.5);
  expect(overlap(9, -5)).toBe(0);
  expect(overlap(14, -5)).toBe(3.5);
});

it("applies daylight saving and matches the first-render offsets", () => {
  const winter = new Date("2027-01-12T12:00:00Z");
  const summer = new Date("2027-07-12T12:00:00Z");
  expect(zoneOffset("Asia/Kolkata", winter)).toBe(5.5);
  expect(zoneOffset("America/New_York", summer)).toBe(-4);
  for (const city of cloudHome.planner.cities)
    expect(
      Math.min(zoneOffset(city.zone, winter), zoneOffset(city.zone, summer)),
    ).toBe(city.offset);
});

it("formats times past midnight and durations", () => {
  expect(formatHour(24.5)).toBe("0:30");
  expect(formatDuration(5.5)).toBe("5 h 30 min");
  expect(formatDuration(0.5)).toBe("30 min");
});
