export type Project = {
  slug: string;
  title: string;
  description: string; // σύντομη, για την κάρτα
  details: string;     // πιο αναλυτική, για τη σελίδα του project
  image: string;
  tags: string[];
  url: string;         // link προς το πραγματικό site
};

export const projects: Project[] = [
  {
    slug: "tonys-cooking",
    title: "Tony's Cooking",
    description: "Site μαγειρικής με συνταγές από όλο τον κόσμο.",
    details:
      "Ένα site μαγειρικής με συνταγές από διάφορες κουζίνες του κόσμου. Το έφτιαξα με WordPress και Elementor και πρόσθεσα δικό μου CSS για να έχει προσωπική εμφάνιση, πέρα από τα έτοιμα στοιχεία του Elementor. Ο στόχος ήταν να βρίσκει ο επισκέπτης εύκολα μια συνταγή και να την ακολουθεί βήμα βήμα.",
    image: "/images/project-1.jpg",
    tags: ["WordPress", "Elementor", "CSS"],
    url: "https://thecomfortbite.lovestoblog.com",
  },
  {
    slug: "project-2",
    title: "Ergo Culture Human Traces",
    description: "Η διαδικτυακή παρουσία μιας κοινωνικής επιχείρησης της Καβάλας για την πολιτιστική κληρονομιά.",
    details: "Η Ergo Culture – Human Traces (Κοιν.Σ.ΕΠ.) είναι κοινωνική συνεταιριστική επιχείρηση με έδρα την Καβάλα, που εξειδικεύεται στη μελέτη, τη διάσωση και την ανάδειξη της πολιτιστικής κληρονομιάς. Σχεδίασα και έφτιαξα το site της με WordPress και Elementor, με δικό μου CSS για προσαρμοσμένη εμφάνιση. Ο στόχος ήταν να παρουσιάζεται καθαρά το έργο της και να βρίσκει εύκολα ο επισκέπτης τις πληροφορίες που ψάχνει.",
    image: "/images/project-2.jpg",
    tags: ["WordPress", "Elementor", "CSS"],
    url: "https://ergoculturehumantraces.infinityfreeapp.com/",
  },
];