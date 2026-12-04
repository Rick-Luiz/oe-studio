import { useState, type FormEvent } from "react";
import { Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/data/products";
import { formatCep } from "@/lib/address";
import { shippingOptions } from "@/lib/shipping";

export function ShippingCalculator() {
  const [cep, setCep] = useState("");
  const [quotedCep, setQuotedCep] = useState("");
  const [error, setError] = useState("");
  const options = quotedCep ? shippingOptions(quotedCep) : [];

  function calculate(event: FormEvent) {
    event.preventDefault();
    const digits = cep.replace(/\D/g, "");
    if (digits.length !== 8) {
      setError("Informe um CEP com 8 dígitos.");
      setQuotedCep("");
      return;
    }
    setError("");
    setQuotedCep(digits);
  }

  return (
    <section className="card-site mt-8 p-5" aria-labelledby="shipping-calculator-title">
      <div className="flex items-center gap-2">
        <Truck className="h-5 w-5 text-primary" />
        <h2 id="shipping-calculator-title" className="text-lg">Calcule frete e prazo</h2>
      </div>
      <form className="mt-4" onSubmit={calculate}>
        <Label htmlFor="product-cep">CEP de entrega</Label>
        <div className="mt-2 flex gap-2">
          <Input
            id="product-cep"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            maxLength={9}
            value={cep}
            onChange={(event) => {
              setCep(formatCep(event.target.value));
              setQuotedCep("");
              setError("");
            }}
            aria-describedby={error ? "product-cep-error" : undefined}
          />
          <Button type="submit" variant="outline">Calcular</Button>
        </div>
      </form>
      {error && <p id="product-cep-error" role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
      {options.length > 0 && (
        <ul className="mt-4 divide-y divide-border text-sm">
          {options.map((option) => (
            <li key={option.method} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span><strong className="block">{option.label}</strong><span className="text-muted-foreground">{option.days[0]} a {option.days[1]} dias úteis após o envio</span></span>
              <strong>{formatPrice(option.price)}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
