import { FlashcardsApp } from "@/components/flashcards-app";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-balance">Flashcards</h1>
        <p className="mt-1 text-subtle">
          Make decks, study what&apos;s due, and let spaced repetition do the scheduling.
        </p>
      </header>
      <FlashcardsApp />
    </main>
  );
}
