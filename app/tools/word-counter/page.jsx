import ToolPage from "@/components/ToolPage";
import WordCounter from "@/components/tools/WordCounter";

export const metadata = {
  title: "Free Word Counter — Count Words & Characters Online",
  description:
    "Paste your text and instantly count words, characters, sentences and reading time. Free, private, no signup — everything stays in your browser.",
  alternates: { canonical: "/tools/word-counter" },
};

export default function Page() {
  return (
    <ToolPage
      eyebrow="Text & Writing"
      title="Word Counter"
      intro="Count words, characters, sentences and estimated reading time as you type. Your text never leaves your browser."
      seoContent={
        <div className="space-y-5 text-muted leading-relaxed">
          <h2 className="h-display text-2xl text-ink">When you need this</h2>
          <p>
            Essays with word limits, Twitter/X posts, meta descriptions capped
            at 160 characters, LinkedIn summaries, college applications —
            anywhere length matters, paste it here first.
          </p>
          <h2 className="h-display text-2xl text-ink">How counts are calculated</h2>
          <p>
            Words are separated by spaces and line breaks. Reading time assumes
            an average pace of 200 words per minute. Sentence counts follow
            full stops, question marks and exclamation marks.
          </p>
        </div>
      }
    >
      <WordCounter />
    </ToolPage>
  );
}
