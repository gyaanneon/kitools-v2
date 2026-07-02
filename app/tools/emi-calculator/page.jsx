import ToolPage from "@/components/ToolPage";
import EmiCalculator from "@/components/tools/EmiCalculator";

export const metadata = {
  title: "EMI Calculator — Home, Car & Personal Loan EMI Online",
  description:
    "Calculate your monthly EMI for any loan in seconds. See total interest, payment breakup and how tenure changes your cost. Free and private.",
  alternates: { canonical: "/tools/emi-calculator" },
};

export default function Page() {
  return (
    <ToolPage
      eyebrow="Finance & Money"
      title="EMI Calculator"
      intro="Enter your loan amount, interest rate and tenure — get your monthly EMI, total interest and full payment breakup instantly."
      seoContent={
        <div className="space-y-5 text-muted leading-relaxed">
          <h2 className="h-display text-2xl text-ink">How EMI is calculated</h2>
          <p>
            This tool uses the standard reducing-balance formula: EMI = P × r ×
            (1+r)ⁿ / ((1+r)ⁿ − 1), where P is the principal, r the monthly
            interest rate and n the number of months. It is the same method
            banks in India use for home, car and personal loans.
          </p>
          <h2 className="h-display text-2xl text-ink">A tip worth lakhs</h2>
          <p>
            Watch the interest share bar above. On a 20-year home loan, interest
            often costs nearly as much as the house itself — shortening tenure
            by even 3–4 years can save several lakhs. Try it with the sliders.
          </p>
        </div>
      }
    >
      <EmiCalculator />
    </ToolPage>
  );
}
