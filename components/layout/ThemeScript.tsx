export function ThemeScript() {
  const code = `
    (function () {
      try {
        var root = document.documentElement;
        root.classList.add('js');
        var stored = localStorage.getItem('rg-theme');
        var theme = stored === 'dark' ? 'dark' : 'light';
        root.dataset.theme = theme;
        if (sessionStorage.getItem('rg-loaded') === '1') {
          root.dataset.rgLoaded = '1';
        }
      } catch (e) {}
    })();
  `;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: code }} />
      <noscript>
        <style>{`.rg-loader { display: none !important; }`}</style>
      </noscript>
    </>
  );
}
