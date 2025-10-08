(function () {
  const { interval, take, finalize } = rxjs;

  const stage = document.getElementById('stage');
  const btnRun = document.getElementById('btnRun');
  const btnReset = document.getElementById('btnReset');

  let subscription = null;

  function appendToken(content, extraClass) {
    const el = document.createElement('span');
    el.className = 'token' + (extraClass ? ' ' + extraClass : '');
    el.textContent = content;
    stage.appendChild(el);
    // allow frame to paint, then show
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  }

  function showEnd() {
    appendToken('|', 'end');
  }

  function reset() {
    if (subscription) {
      subscription.unsubscribe();
      subscription = null;
    }
    stage.innerHTML = '';
  }

  function run() {
    reset();
    // interval(1000).pipe(take(4))
    const source$ = interval(1000).pipe(
      take(4),
      finalize(() => showEnd())
    );

    subscription = source$.subscribe({
      next: (value) => appendToken(String(value)),
      complete: () => {}
    });
  }

  btnRun.addEventListener('click', run);
  btnReset.addEventListener('click', reset);

  // Auto-run on load for convenience
  run();
})();

