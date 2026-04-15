import { add } from "@/logik/sum";
import { describe, it, expect } from "vitest";

describe("add", () => {
  it("Wenn wir 2 + 3 Addieren, erwarten wir 5", () => {
    expect(add(2, 3)).toBe(5);
  });
  it("Wenn wir 3 + 2 Addieren, erwarten wir 3", () => {
    expect(add(3, 2)).toBe(5);
  });

  it("Wenn wir 0 + 3 Addieren, erwarten wir 3", () => {
    expect(add(0, 3)).toBe(3);
  });
  it("Wenn wir 3 + 0 Addieren, erwarten wir 3", () => {
    expect(add(3, 0)).toBe(3);
  });

  it("Wenn wir negativen Zahlen Addieren, erwarten wir negativen Zahlen", () => {
    expect(add(-3, -6)).toBe(-9);
  });

  it("Wenn wir negativen mit positiven Zahlen Addieren, erwarten wir neue Zahlen", () => {
    expect(add(-3, +6)).toBe(3);
  });
  it("Wenn wir negativen mit positiven Zahlen Addieren, erwarten wir neue Zahlen", () => {
    expect(add(3, -6)).toBe(-3);
  });
});
