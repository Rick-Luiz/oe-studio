import { describe, expect, it } from "vitest";
import { dateInputToday, formatPhone } from "@/lib/form-fields";

describe("Campos de contato e data", () => {
  it("mascara celular no padrão (11) 90000-0000", () => {
    expect(formatPhone("11978235579")).toBe("(11) 97823-5579");
    expect(formatPhone("(11) 97823-5579")).toBe("(11) 97823-5579");
  });

  it("mascara telefone fixo com dez dígitos", () => {
    expect(formatPhone("1133334444")).toBe("(11) 3333-4444");
  });

  it("usa a data local de hoje para bloquear dias anteriores", () => {
    expect(dateInputToday(new Date(2026, 11, 4, 23, 59))).toBe("2026-12-04");
  });
});
