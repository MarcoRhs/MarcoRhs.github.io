// Both examples run locally with illustrative data. No production service is contacted.
(() => {
  const demo = document.querySelector('#milo-demo');
  const report = document.querySelector('#automation');
  function bind(group, change) {
    const buttons = group.querySelectorAll('button');
    for (const button of buttons) {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        change(button.value);
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      });
    }
    group.hidden = false;
  }

  for (const group of demo?.querySelectorAll('.work-options') ?? []) {
    const key = group.querySelector('button').dataset.choice;
    bind(group, value => {
      for (const item of demo.querySelectorAll('[data-variant^="' + key + '-"]')) {
        item.hidden = item.dataset.variant !== key + '-' + value;
      }
      if (key === 'weather') demo.classList.toggle('is-raining', value === '1');
    });
  }

  if (!report) return;
  const rows = report.querySelectorAll('tbody tr');
  const total = report.querySelector('.work-total b span');
  function showDay(timeZone) {
    const clock = new Intl.DateTimeFormat('en-GB', {timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
    const lang = document.documentElement.lang;
    const day = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, {timeZone, day: 'numeric', month: 'short'});
    const target = day.format(new Date('2026-12-18T12:00:00Z'));
    let count = 0;
    for (const row of rows) {
      const time = row.querySelector('time');
      const instant = new Date(time.dateTime);
      const date = day.format(instant);
      time.textContent = clock.format(instant);
      row.cells[2].textContent = date;
      row.classList.toggle('is-counted', date === target);
      if (date === target) count++;
    }
    total.textContent = String(count);
    report.querySelector('.zone-note').hidden = count !== 0;
  }
  showDay('Europe/Berlin');
  bind(report.querySelector('.work-options'), showDay);
})();
