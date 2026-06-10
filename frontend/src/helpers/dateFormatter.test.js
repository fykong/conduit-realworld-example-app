import dateFormatter, { formatRelativeTime } from "./dateFormatter";

it("should format an ISO string", () => {
  const ISOString = "2020-01-01T12:11:08.212Z";
  expect(dateFormatter(ISOString)).toBe("January 1, 2020");
});

describe("formatRelativeTime", () => {
  const baseNow = new Date("2024-01-01T12:00:00.000Z").getTime();

  it("returns null when date is missing", () => {
    expect(formatRelativeTime(null, baseNow)).toBeNull();
    expect(formatRelativeTime(undefined, baseNow)).toBeNull();
  });

  it("shows '刚刚' when less than 1 minute", () => {
    const target = new Date("2024-01-01T11:59:30.000Z");
    expect(formatRelativeTime(target, baseNow)).toBe("刚刚");
  });

  it("shows X 分钟前 when between 1 minute and 1 hour", () => {
    const target = new Date("2024-01-01T11:55:00.000Z");
    expect(formatRelativeTime(target, baseNow)).toBe("5 分钟前");
  });

  it("shows X 小时前 when between 1 hour and 1 day", () => {
    const target = new Date("2024-01-01T09:00:00.000Z");
    expect(formatRelativeTime(target, baseNow)).toBe("3 小时前");
  });

  it("shows X 天前 when more than 1 day", () => {
    const target = new Date("2023-12-28T12:00:00.000Z");
    expect(formatRelativeTime(target, baseNow)).toBe("4 天前");
  });

  it("works correctly when target time is in future", () => {
    const target = new Date("2024-01-01T12:05:00.000Z");
    expect(formatRelativeTime(target, baseNow)).toBe("5 分钟前");
  });
});
