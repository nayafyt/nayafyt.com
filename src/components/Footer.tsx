export default function Footer() {
  return (
    <footer className="relative py-8 px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 max-w-md gradient-bar opacity-60" />
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-[var(--color-text-muted)]">
          &copy; {new Date().getFullYear()} Naya Fytali
        </p>
      </div>
    </footer>
  );
}
