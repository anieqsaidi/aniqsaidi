import { sprite } from './pixelArt.js';

// Published CMS lists can replace the statically rendered records after hydration.
export function decorateRecords() {
  const list = document.querySelector<HTMLElement>('.credential-list');
  if (!list) return;
  const page = document.body.dataset.section;
  const filters = document.querySelector('.award-filters');
  let selected = 'All';
  function update() {
    const rows = [...list!.querySelectorAll<HTMLElement>('.credential')];
    rows.forEach((row,index) => {
      const title = row.dataset.sortTitle || row.querySelector('h2')?.textContent || '';
      if (page === 'awards') row.hidden = selected !== 'All' && selected !== (/fujitsu/i.test(title) ? 'Fujitsu' : 'University');
      if (row.dataset.decorated) return;
      row.dataset.decorated = 'true';
      if (page !== 'leadership') {
        const colour = /silver/i.test(title) ? 4 : /bronze/i.test(title) ? 8 : 0;
        row.insertAdjacentHTML('afterbegin', page === 'awards' ? sprite('cup',colour) : sprite('badge',index));
      }
      const target = /CITREx/i.test(title) ? 'naturel-kiss-online-shopping'
        : /CInno/i.test(title) ? 'e-aduan-hygiene-system' : '';
      if (target || /Deputy Vice-Chancellor|President, Student Representative Council/i.test(title)) {
        const link = document.createElement('a');
        link.href = target ? '/projects/?project=' + target : '/archives/';
        link.textContent = target ? 'View project →' : 'Press coverage →';
        row.querySelector('div')?.append(link);
      }
    });
  }
  if (filters) {
    for (const name of ['All','Fujitsu','University']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.setAttribute('aria-pressed',String(name === selected));
      button.onclick = () => {
        selected = name;
        filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',String(b === button)));
        update();
      };
      filters.append(button);
    }
  }
  update();
  new MutationObserver(update).observe(list,{childList:true});
}
