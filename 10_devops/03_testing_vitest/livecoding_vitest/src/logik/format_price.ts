/* 
1.  Erstelle `src/utils/price.ts`.
2.  Schreibe `formatPrice(amount: number)`, die z.B. `100` in `"100,00 €"` verwandelt.
3.  Erstelle `src/utils/price.test.ts`. Prüfe:
    - Werden Nachkommastellen korrekt gerundet?
    - Wird das Euro-Symbol angehängt?

*/

export const formatPrice = (amount: number): string => {
  const result = amount.toFixed(2);
  return result + "€";
};
