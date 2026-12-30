// 3案（PC／スマホ）共通：スクロールでの出現、メニュー、確認用の切り替え
(() => {
  // 出現：スクロールで画面の下から 20% 入ったら .is-in を付け、監視をやめる（1回だけ）。
  // <head> の小さなスクリプトが、この印を3秒待つ。来なければ、出現前の状態を解除する
  window.revealReady = true;
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('is-in');
    }
  }, { rootMargin: '0px 0px -20% 0px' });
  // 開いた時にもう画面に入っている物は、隠さず最初から見せる（出現の指定を外す）。
  // 縦に長い画面で、見出しだけが隠れたまま本文が先に見える、という状態を作らないため
  const firstScreenBottom = window.innerHeight;
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < firstScreenBottom) el.removeAttribute('data-reveal');
    else revealObserver.observe(el);
  });

  // メニュー（スマホ）。dialog を開き、中のリンクか「閉じる」で閉じる
  const menu = document.getElementById('menu');
  if (menu) {
    document.querySelectorAll('[data-menu="open"]').forEach((button) => {
      button.addEventListener('click', () => menu.showModal());
    });
    menu.addEventListener('click', (event) => {
      if (event.target.closest('[data-menu="close"], a[href]')) menu.close();
    });
  }

  // 確認用：募集を止めた時の表示に切り替える
  const recToggle = document.getElementById('recToggle');
  recToggle?.addEventListener('click', () => {
    const closed = document.body.classList.toggle('closed');
    recToggle.setAttribute('aria-pressed', String(closed));
    recToggle.textContent = closed ? '募集中の表示に戻す' : '募集を止めた時の表示';
  });

})();
