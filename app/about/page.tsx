export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">About</h1>

      <div className="space-y-5 max-w-[65ch] text-lg leading-relaxed opacity-90">
        <p>
          Καλώς ήρθες στο <strong className="font-semibold opacity-100">Protoporos</strong> — το προσωπικό μου portfolio, όπου ανεβάζω σταδιακά όσα φτιάχνω καθώς μαθαίνω και εξελίσσομαι.
        </p>

        <ul className="space-y-2.5 pl-5 list-disc marker:text-[var(--accent)]">
          <li>
            <strong className="font-semibold opacity-100">Web & layout:</strong>{" "}
            Ιστοσελίδες με{" "}
            <strong className="font-medium opacity-100">WordPress, Elementor και CSS</strong>, από τη διάταξη μέχρι το τελικό χτίσιμο.
          </li>
          <li>
            <strong className="font-semibold opacity-100">Custom & apps:</strong>{" "}
            <strong className="font-medium opacity-100">React / Next.js</strong> (όπως και το ίδιο το site) για πιο ευέλικτες σελίδες και εφαρμογές.
          </li>
        </ul>

        <p>
          Ρίξε μια ματιά στη δουλειά μου στα {" "}
          <a
            href="/projects"
            className="text-[var(--accent)] hover:underline underline-offset-4"
          >
            projects
          </a>
          .
        </p>
      </div>
    </main>
  );
}