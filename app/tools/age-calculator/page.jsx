import ToolPage from "@/components/ToolPage";
import AgeCalculator from "@/components/tools/AgeCalculator";

export const metadata = {
  title: "Age Calculator — Exact Age in Years, Months & Days",
  description:
    "Find your exact age from your date of birth — in years, months, days, weeks and total days. Useful for forms, exams and official documents.",
  alternates: { canonical: "/tools/age-calculator" },
};

export default function Page() {
  return (
    <ToolPage
      eyebrow="Everyday Calculators"
      title="Age Calculator"
      intro="Enter a date of birth and get the exact age in years, months and days — plus total months, weeks and days lived."
      seoContent={
        <div className="space-y-5 text-muted leading-relaxed">
          <h2 className="h-display text-2xl text-ink">Why exact age matters</h2>
          <p>
            Government forms, competitive exam eligibility (UPSC, SSC, banking),
            school admissions and insurance all ask for age as on a specific
            date. Set the &ldquo;Age as on&rdquo; field to that cutoff date to
            check eligibility precisely.
          </p>
          <h2 className="h-display text-2xl text-ink">How it counts</h2>
          <p>
            The calculator counts complete calendar years and months first, then
            leftover days — the same convention used in official documents. Leap
            years are handled automatically.
          </p>
        </div>
      }
    >
      <AgeCalculator />
    </ToolPage>
  );
}
