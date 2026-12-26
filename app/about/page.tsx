export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">About</h1>

      <div className="space-y-4 text-lg leading-relaxed opacity-90">
        <p>
          Καλώς ήρθες στο Protoporos! Σε αυτό το site θα δεις ιστοσελίδες σχεδιασμένες 
          και κατασκευασμένες με WordPress, Elementor και CSS, από την ιδέα και τη διάταξη μέχρι το τελικό αποτέλεσμα.
        </p>

        <p>
          Αξιοποιεί επίσης το React (Next.js). Αυτό το portfolio είναι φτιαγμένο με αυτό 
          και το χρησιμοποιεί για να δημιουργεί πιο προσαρμοσμένες και ευέλικτες σελίδες.
        </p>

        <p>
          Εδώ θα ανεβάζω σταδιακά όλα τα projects μου, από ιστοσελίδες μέχρι
          εφαρμογές, όσο προχωράω και μαθαίνω νέα πράγματα. Αν θες να δεις τι
          έχω φτιάξει μέχρι τώρα, πέρασε από τα{" "}
          <a href="/projects" className="text-[var(--accent)] hover:underline">
            projects
          </a>
          .
        </p>
      </div>
    </main>
  );
}