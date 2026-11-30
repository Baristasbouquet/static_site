(() => {
  const grid = document.querySelector('[data-events]');
  if (!grid || !Array.isArray(window.BB_EVENTS)) return;

  const assetBase = document.currentScript.src;
  const preview = grid.dataset.events === 'preview';
  const events = [...window.BB_EVENTS].sort((first, second) =>
    first.date.localeCompare(second.date) ||
    (first.start ?? '').localeCompare(second.start ?? '')
  );
  const visibleEvents = preview ? events.slice(0, 3) : events;

  const dateFormat = new Intl.DateTimeFormat('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  });
  const timeFormat = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric', minute: '2-digit', timeZone: 'UTC'
  });
  // Use UTC only for formatting the Central wall-clock values without shifting them.
  const displayTime = (date, time) => new Date(`${date}T${time}:00Z`);

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function eventImage(photo) {
    if (!photo?.src) return;

    let source;
    try {
      source = new URL(photo.src, assetBase);
    } catch {
      return;
    }

    const image = element('img');
    image.alt = photo.alt ?? '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', () => image.remove(), { once: true });
    image.src = source.href;
    return image;
  }

  function eventLink(event, date) {
    const external = event.link && /^https?:\/\//i.test(event.link.url);
    if (!external && !preview) return;

    const label = external ? (event.link.type === 'tickets' ? 'Buy tickets' : 'More info') : 'View event';
    const link = element('a', external ? `${label} ↗` : label, 'event-link');
    link.href = external ? event.link.url : `events/#${encodeURIComponent(event.id)}`;
    link.setAttribute('aria-label', `${label}: ${event.title} on ${date}`);
    return link;
  }

  function renderCard(event) {
    const card = element('article', undefined, 'event-card');
    if (!preview) card.id = event.id;

    const date = dateFormat.format(displayTime(event.date, '00:00'));
    const day = element('time', date);
    day.dateTime = event.date;
    const metadata = element('span', undefined, 'event-date');
    metadata.append(day, ` · ${event.location}`);

    const hours = element('p', event.hours, 'event-hours');
    if (event.start && event.end) {
      const label = timeFormat.formatRange(
        displayTime(event.date, event.start), displayTime(event.date, event.end)
      );
      hours.textContent = label;
    }

    const body = element('div', undefined, 'event-body');
    body.append(metadata, element('h3', event.title), hours, element('p', event.description));
    const link = eventLink(event, date);
    if (link) body.append(link);

    const image = eventImage(event.image);
    if (image) card.append(image);
    card.append(body);
    return card;
  }

  grid.append(...visibleEvents.map(renderCard));
  if (!visibleEvents.length) {
    grid.append(element('p', 'Check back soon for upcoming events.'));
  }

  // The target is created by JavaScript when a visitor follows a homepage card.
  if (!preview && location.hash) {
    const target = visibleEvents.find(event => `#${encodeURIComponent(event.id)}` === location.hash);
    if (target) document.getElementById(target.id).scrollIntoView();
  }
})();
