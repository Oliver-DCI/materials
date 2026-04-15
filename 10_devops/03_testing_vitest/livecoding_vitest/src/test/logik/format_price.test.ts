import { describe, it, expect } from "vitest";
import { formatPrice } from "@/logik/format_price";

describe("Price_Format", () => {
  it("Wir erwarten eine Zahl mit zwei Nachkommastellen", () => {
    const result = formatPrice(100);
    expect(result).toContain("100.00");
    expect(result).toContain("€");
  });

  it("Wir erwarten eine Zahl mit zwei Nachkommastellen", () => {
    const result = formatPrice(100);
    // [1,2,3] : 1 
    expect(result).toContain("100.00");
    expect(result).toContain("€");
  });
});
