export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container flex h-16 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          &copy; {year} Learnify. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
