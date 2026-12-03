type Officina32BarProps = {
  logoHref?: string
  showLogo?: boolean
}

export default function Officina32Bar({ logoHref = '/', showLogo = true }: Officina32BarProps) {
  return (
    <header className={showLogo ? 'officina32-bar' : 'officina32-bar is-logo-hidden'}>
      {showLogo ? (
        <a href={logoHref} className="officina32-logo" aria-label="Officina32">
          <img src="/officina32/logo.svg" alt="Officina32" width={180} height={36} />
        </a>
      ) : null}
      <a className="officina32-back" href="/">Scopri OFF32</a>
      <style>{`
        .officina32-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 5%;
        }
        .officina32-bar.is-logo-hidden { justify-content: flex-end; }
        .officina32-logo img { display: block; height: 36px; width: auto; }
        .officina32-bar .officina32-back {
          display: inline-block;
          border: 1px solid #0D0D0D;
          color: #0D0D0D;
          text-decoration: none;
          font-size: 12px;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 14px 22px;
          background: transparent;
          box-shadow: 3px 3px 0 #694aff;
        }
      `}</style>
    </header>
  )
}
