export default function SiteFooter() {
  return (
    <footer className="instructions">
      Created by <a href="https://javier.xyz">javierbyte</a>. This site uses{' '}
      <a href="https://brutalita.com">Brutalita Sans</a>. Follow me on{' '}
      <a href="https://x.com/javierbyte">X</a> to stay updated.
      <nav className="site-footer-links" aria-label="PINTR information">
        <a href="https://apps.apple.com/app/id6832342454">PINTR for iOS</a>
        <a href="/pintr/support">Support</a>
        <a href="/pintr/privacy">Privacy Policy</a>
      </nav>
    </footer>
  );
}
