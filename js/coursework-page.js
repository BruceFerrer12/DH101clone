(function () {
  'use strict';

  const file = new URLSearchParams(window.location.search).get('file');
  const entryMatch = file && /^(makes|reflections)\/week(0[1-9]|1[0-3])\.md$/.exec(file);
  const entryType = document.getElementById('archive-entry-type');
  const entryTitle = document.getElementById('archive-entry-title');
  const entryContent = document.getElementById('archive-entry-content');
  const entryStatus = document.getElementById('archive-entry-status');

  function showError(message) {
    console.error('Unable to load DH101 archive entry:', message);
    entryStatus.textContent = `ARCHIVE ERROR // ${message}`;
    entryStatus.setAttribute('role', 'alert');
  }

  function initializeWeek09Collage() {
    const image = entryContent.querySelector('img');
    if (!image) {
      throw new Error('The Week 9 collage image could not be found.');
    }

    const labels = [
      'Original', 'Black & White', 'Vintage', 'Cyberpunk', 'Oil Painting',
      'Watercolor', 'Pencil Sketch', 'Anime', 'Pixel Art', 'Glitch',
      'Pop Art', 'Sepia', 'Low Poly', 'Neon Outline', 'Ink Wash',
      'Fantasy Art', 'LEGO', 'Thermal', 'Surrealism', 'Film Noir'
    ];
    const collage = document.createElement('figure');
    collage.className = 'week09-collage';
    const stage = document.createElement('div');
    stage.className = 'week09-collage-stage';
    const tiles = document.createElement('div');
    tiles.className = 'week09-collage-tiles';
    tiles.setAttribute('role', 'group');
    tiles.setAttribute('aria-label', 'Interactive image collage');
    const status = document.createElement('figcaption');
    status.className = 'week09-collage-status';
    status.setAttribute('aria-live', 'polite');
    status.textContent = 'Select any tile to enlarge it. Select it again to return to the full collage.';

    const parent = image.parentElement;
    if (parent.tagName === 'P' && !parent.textContent.trim()) {
      parent.replaceWith(collage);
    } else {
      image.replaceWith(collage);
    }

    stage.append(image, tiles);
    collage.append(stage, status);

    labels.forEach((label, index) => {
      const tile = document.createElement('button');
      const column = index % 5;
      const row = Math.floor(index / 5);
      tile.className = 'week09-collage-tile';
      tile.type = 'button';
      tile.setAttribute('aria-label', `Toggle zoom for ${label}`);
      tile.setAttribute('aria-pressed', 'false');
      tile.style.backgroundImage = `url("${image.currentSrc || image.src}")`;
      tile.style.backgroundPosition = `${column * 25}% ${row * (100 / 3)}%`;
      tile.addEventListener('click', () => {
        const isSelected = tile.classList.contains('is-selected');
        tiles.querySelectorAll('.week09-collage-tile').forEach(button => {
          button.classList.remove('is-selected');
          button.setAttribute('aria-pressed', 'false');
        });

        if (isSelected) {
          collage.classList.remove('is-zoomed');
          status.textContent = 'Showing the full collage. Select any tile to enlarge it.';
          return;
        }

        tile.classList.add('is-selected');
        tile.setAttribute('aria-pressed', 'true');
        collage.classList.add('is-zoomed');
        status.textContent = `Enlarged: ${label}. Select it again to return to the full collage.`;
      });
      tiles.append(tile);
    });
  }

  function initializeWeek12Slideshow() {
    const images = Array.from(entryContent.querySelectorAll('img'));
    if (images.length !== 4) {
      const error = document.createElement('p');
      error.className = 'week12-slideshow-error';
      error.setAttribute('role', 'alert');
      error.textContent = `The Week 12 slideshow needs four images; found ${images.length}.`;
      entryContent.prepend(error);
      console.error('Unable to initialize the Week 12 slideshow:', error.textContent);
      return;
    }

    const imageParagraphs = new Set(
      images.map(image => image.parentElement).filter(parent => parent.tagName === 'P')
    );
    const slideshow = document.createElement('figure');
    slideshow.className = 'week12-slideshow';
    const stage = document.createElement('div');
    stage.className = 'week12-slideshow-stage';
    const controls = document.createElement('div');
    controls.className = 'week12-slideshow-controls';
    const previous = document.createElement('button');
    previous.className = 'week12-slideshow-button';
    previous.type = 'button';
    previous.textContent = 'Previous';
    previous.setAttribute('aria-label', 'Show previous image');
    const status = document.createElement('figcaption');
    status.className = 'week12-slideshow-status';
    status.setAttribute('aria-live', 'polite');
    const next = document.createElement('button');
    next.className = 'week12-slideshow-button';
    next.type = 'button';
    next.textContent = 'Next';
    next.setAttribute('aria-label', 'Show next image');
    const pagination = document.createElement('div');
    pagination.className = 'week12-slideshow-pagination';
    pagination.setAttribute('role', 'group');
    pagination.setAttribute('aria-label', 'Choose an image');
    let activeIndex = 0;

    const firstImage = images[0];
    if (firstImage.parentElement.tagName === 'P' && !firstImage.parentElement.textContent.trim()) {
      firstImage.parentElement.replaceWith(slideshow);
    } else {
      firstImage.before(slideshow);
    }

    images.forEach((image, index) => {
      image.className = 'week12-slideshow-image';
      image.hidden = index !== activeIndex;
      stage.append(image);

      const pageButton = document.createElement('button');
      pageButton.className = 'week12-slideshow-page';
      pageButton.type = 'button';
      pageButton.setAttribute('aria-label', `Show image ${index + 1}: ${image.alt}`);
      pageButton.addEventListener('click', () => showSlide(index));
      pagination.append(pageButton);
    });
    imageParagraphs.forEach(paragraph => {
      if (!paragraph.querySelector('img') && !paragraph.textContent.trim()) {
        paragraph.remove();
      }
    });

    function showSlide(index) {
      activeIndex = index;
      images.forEach((image, imageIndex) => {
        image.hidden = imageIndex !== activeIndex;
      });
      Array.from(pagination.children).forEach((pageButton, pageIndex) => {
        if (pageIndex === activeIndex) {
          pageButton.setAttribute('aria-current', 'true');
        } else {
          pageButton.removeAttribute('aria-current');
        }
      });
      previous.disabled = activeIndex === 0;
      next.disabled = activeIndex === images.length - 1;
      status.textContent = `Image ${activeIndex + 1} of ${images.length}: ${images[activeIndex].alt}`;
    }

    previous.addEventListener('click', () => showSlide(activeIndex - 1));
    next.addEventListener('click', () => showSlide(activeIndex + 1));
    controls.append(previous, status, next);
    slideshow.append(stage, controls, pagination);
    showSlide(activeIndex);
  }

  function initializeWeek13Email() {
    const headings = Array.from(entryContent.querySelectorAll('h2'));
    const artifactHeading = headings.find(heading => heading.textContent.trim() === 'The Artifact');
    const contextHeading = headings.find(heading => heading.textContent.trim() === 'Context Statement');
    if (!artifactHeading || !contextHeading) {
      const error = document.createElement('p');
      error.className = 'week13-email-error';
      error.setAttribute('role', 'alert');
      error.textContent = 'The Week 13 email could not be formatted because its artifact or context section is missing.';
      entryContent.prepend(error);
      console.error('Unable to initialize the Week 13 email:', error.textContent);
      return;
    }

    const artifactNodes = [];
    for (let node = artifactHeading.nextSibling; node && node !== contextHeading; node = node.nextSibling) {
      artifactNodes.push(node);
    }

    const details = {};
    const detailParagraphs = [];
    const messageNodes = [];
    artifactNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'P') {
        const match = /^(From|To|Subject|Date):\s*(.+)$/.exec(node.textContent.trim());
        if (match) {
          details[match[1].toLowerCase()] = match[2];
          detailParagraphs.push(node);
          return;
        }
      }

      if (node.nodeType !== Node.TEXT_NODE || node.textContent.trim()) {
        messageNodes.push(node);
      }
    });

    if (!details.from || !details.to || !details.subject || !details.date) {
      const error = document.createElement('p');
      error.className = 'week13-email-error';
      error.setAttribute('role', 'alert');
      error.textContent = 'The Week 13 email is missing sender, recipient, subject, or date information.';
      entryContent.insertBefore(error, contextHeading);
      console.error('Unable to initialize the Week 13 email:', error.textContent);
      return;
    }

    const email = document.createElement('section');
    email.className = 'week13-gmail';
    email.setAttribute('aria-label', 'Future Gmail message');
    const topbar = document.createElement('header');
    topbar.className = 'week13-gmail-topbar';
    const brand = document.createElement('div');
    brand.className = 'week13-gmail-brand';
    const logo = document.createElement('span');
    logo.className = 'week13-gmail-logo';
    logo.setAttribute('aria-hidden', 'true');
    logo.textContent = 'G';
    const brandName = document.createElement('span');
    brandName.textContent = 'Gmail';
    const year = document.createElement('span');
    year.className = 'week13-gmail-year';
    year.textContent = '2046';
    brand.append(logo, brandName, year);

    const search = document.createElement('div');
    search.className = 'week13-gmail-search';
    search.textContent = 'Search your mail';
    const account = document.createElement('span');
    account.className = 'week13-gmail-account';
    account.setAttribute('aria-label', `Account: ${details.from}`);
    account.textContent = details.from.charAt(0).toUpperCase();
    topbar.append(brand, search, account);

    const layout = document.createElement('div');
    layout.className = 'week13-gmail-layout';
    const sidebar = document.createElement('aside');
    sidebar.className = 'week13-gmail-sidebar';
    sidebar.setAttribute('aria-label', 'Mail folders');
    const compose = document.createElement('div');
    compose.className = 'week13-gmail-compose';
    compose.textContent = 'Compose';
    const folders = document.createElement('nav');
    folders.className = 'week13-gmail-folders';
    folders.setAttribute('aria-label', 'Folders');
    ['Inbox', 'Starred', 'Snoozed', 'Sent', 'Drafts'].forEach((folder, index) => {
      const item = document.createElement('div');
      item.className = 'week13-gmail-folder';
      item.textContent = folder;
      if (index === 0) {
        item.classList.add('is-active');
        item.setAttribute('aria-current', 'page');
      }
      folders.append(item);
    });
    sidebar.append(compose, folders);

    const message = document.createElement('article');
    message.className = 'week13-gmail-message';
    const toolbar = document.createElement('div');
    toolbar.className = 'week13-gmail-toolbar';
    toolbar.textContent = 'Back to Inbox     Archive     Delete     More';
    const subject = document.createElement('h3');
    subject.className = 'week13-gmail-subject';
    subject.textContent = details.subject;
    const inboxLabel = document.createElement('span');
    inboxLabel.className = 'week13-gmail-inbox-label';
    inboxLabel.textContent = 'Inbox';
    subject.append(inboxLabel);

    const senderRow = document.createElement('div');
    senderRow.className = 'week13-gmail-sender-row';
    const senderAvatar = document.createElement('span');
    senderAvatar.className = 'week13-gmail-sender-avatar';
    senderAvatar.setAttribute('aria-hidden', 'true');
    senderAvatar.textContent = details.from.charAt(0).toUpperCase();
    const senderDetails = document.createElement('div');
    senderDetails.className = 'week13-gmail-sender-details';
    const sender = document.createElement('strong');
    sender.textContent = details.from;
    const recipient = document.createElement('span');
    recipient.textContent = `to ${details.to}`;
    senderDetails.append(sender, recipient);
    const date = document.createElement('time');
    date.className = 'week13-gmail-date';
    date.textContent = details.date;
    senderRow.append(senderAvatar, senderDetails, date);

    const body = document.createElement('div');
    body.className = 'week13-gmail-body';
    messageNodes.forEach(node => body.append(node));
    detailParagraphs.forEach(paragraph => paragraph.remove());
    message.append(toolbar, subject, senderRow, body);
    layout.append(sidebar, message);
    email.append(topbar, layout);
    artifactHeading.after(email);
  }

  function initializeWeek05Gif() {
    const image = entryContent.querySelector('img');
    const status = document.createElement('p');
    status.className = 'week05-gif-status';
    status.setAttribute('aria-live', 'polite');

    if (!image) {
      console.error('Unable to initialize the Week 5 GIF: no image was found.');
      status.textContent = 'The Week 5 GIF could not be displayed.';
      entryContent.append(status);
      return;
    }

    const button = document.createElement('button');
    button.className = 'week05-gif-toggle';
    button.type = 'button';
    button.disabled = true;
    button.setAttribute('aria-label', 'Pause the animated Week 5 GIF');
    button.setAttribute('aria-pressed', 'false');
    const control = document.createElement('div');
    control.className = 'week05-gif-control';
    const imageParent = image.parentElement;
    if (imageParent.tagName === 'P' && !imageParent.textContent.trim()) {
      imageParent.replaceWith(control);
    } else {
      image.replaceWith(control);
    }
    button.append(image);
    control.append(button);
    status.textContent = 'Loading the looping GIF...';
    control.append(status);

    const gifUrl = image.src;

    image.addEventListener('load', () => {
      button.disabled = false;
      if (button.getAttribute('aria-pressed') === 'false') {
        status.textContent = 'Playing. Click the GIF to pause it.';
      }
    });

    image.addEventListener('error', () => {
      button.disabled = true;
      status.textContent = 'The GIF could not be loaded. Refresh the page to try again.';
      console.error('Unable to load the Week 5 GIF:', gifUrl);
    });

    if (image.complete && image.naturalWidth > 0) {
      button.disabled = false;
      status.textContent = 'Playing. Click the GIF to pause it.';
    }

    button.addEventListener('click', () => {
      const isPaused = button.getAttribute('aria-pressed') === 'true';
      if (isPaused) {
        const replayUrl = new URL(gifUrl);
        replayUrl.searchParams.set('restart', Date.now().toString());
        button.disabled = true;
        image.src = replayUrl.href;
        button.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-label', 'Pause the animated Week 5 GIF');
        status.textContent = 'Resuming the loop...';
        return;
      }

      if (!image.complete || image.naturalWidth === 0) {
        status.textContent = 'The GIF is still loading. Please try again in a moment.';
        return;
      }

      const frame = document.createElement('canvas');
      frame.width = image.naturalWidth;
      frame.height = image.naturalHeight;
      const context = frame.getContext('2d');
      if (!context) {
        status.textContent = 'The GIF could not be paused in this browser.';
        console.error('Unable to pause the Week 5 GIF: canvas is unavailable.');
        return;
      }

      try {
        context.drawImage(image, 0, 0);
        image.src = frame.toDataURL('image/png');
      } catch (error) {
        status.textContent = 'The GIF could not be paused in this browser.';
        console.error('Unable to pause the Week 5 GIF:', error);
        return;
      }

      button.setAttribute('aria-pressed', 'true');
      button.setAttribute('aria-label', 'Resume the animated Week 5 GIF');
      status.textContent = 'Paused. Click the GIF to resume the loop.';
    });
  }

  function initializeWeek06Analysis() {
    const heading = Array.from(entryContent.querySelectorAll('h3'))
      .find(element => element.textContent.trim() === "ChatGPT's Analysis");

    if (!heading) {
      console.error("Unable to initialize the Week 6 ChatGPT analysis: heading not found.");
      return;
    }

    const details = document.createElement('details');
    details.className = 'week06-analysis';
    const summary = document.createElement('summary');
    summary.textContent = "ChatGPT's Analysis";
    details.append(summary);
    heading.before(details);
    heading.remove();

    while (details.nextSibling && !(details.nextElementSibling && details.nextElementSibling.tagName === 'H2')) {
      details.append(details.nextSibling);
    }
  }

  function loadWeek07MapLibrary() {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    const stylesheetLoaded = new Promise((resolve, reject) => {
      stylesheet.onload = resolve;
      stylesheet.onerror = () => reject(new Error('Leaflet styles could not be loaded.'));
    });
    document.head.append(stylesheet);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    const scriptLoaded = new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error('Leaflet could not be loaded.'));
    });
    document.head.append(script);

    return Promise.all([stylesheetLoaded, scriptLoaded]);
  }

  function initializeWeek07Map() {
    const mapArtifact = document.getElementById('week07-map-artifact');
    const mapViewer = document.getElementById('week07-map-viewer');
    const mapStatus = document.getElementById('week07-map-status');
    const mapOpenLink = document.getElementById('week07-map-open-link');
    const mapId = '1npvTmKyzY1LsBCRcgIvyUsmvCtePdd8';
    const mapOpenUrl = new URL('https://www.google.com/maps/d/u/0/edit');
    mapOpenUrl.search = new URLSearchParams({
      mid: mapId,
      ll: '7.598429150691793,0',
      z: '2'
    }).toString();

    mapOpenLink.href = mapOpenUrl.href;
    mapArtifact.hidden = false;

    loadWeek07MapLibrary()
      .then(() => fetch(`https://www.google.com/maps/d/kml?mid=${mapId}&forcekml=1`))
      .then(response => {
        if (!response.ok) {
          throw new Error(`The Google My Maps data could not be loaded (HTTP ${response.status}).`);
        }
        return response.text();
      })
      .then(kml => {
        const kmlDocument = new DOMParser().parseFromString(kml, 'application/xml');
        if (kmlDocument.getElementsByTagName('parsererror').length > 0) {
          throw new Error('The Google My Maps data is not valid KML.');
        }

        const namespace = 'http://www.opengis.net/kml/2.2';
        const placemarks = Array.from(kmlDocument.getElementsByTagNameNS(namespace, 'Placemark'));
        const worldBounds = window.L.latLngBounds([[-85.05112878, -180], [85.05112878, 180]]);
        const map = window.L.map(mapViewer, {
          maxBounds: worldBounds,
          maxBoundsViscosity: 1,
          minZoom: 2,
          maxZoom: 18,
          scrollWheelZoom: true
        });
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
          noWrap: true
        }).addTo(map);

        let markerCount = 0;
        placemarks.forEach(placemark => {
          const point = placemark.getElementsByTagNameNS(namespace, 'Point')[0];
          const coordinates = point && point.getElementsByTagNameNS(namespace, 'coordinates')[0];
          if (!coordinates || !coordinates.textContent.trim()) {
            return;
          }

          const values = coordinates.textContent.trim().split(',').map(Number);
          const longitude = values[0];
          const latitude = values[1];
          if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
              latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
            throw new Error('A location in the Google My Maps data has invalid coordinates.');
          }

          const nameElement = placemark.getElementsByTagNameNS(namespace, 'name')[0];
          const descriptionElement = placemark.getElementsByTagNameNS(namespace, 'description')[0];
          const popup = document.createElement('div');
          const title = document.createElement('strong');
          title.textContent = nameElement ? nameElement.textContent.trim() : 'Map location';
          popup.append(title);
          if (descriptionElement && descriptionElement.textContent.trim()) {
            const description = document.createElement('p');
            description.textContent = descriptionElement.textContent.trim();
            popup.append(description);
          }

          window.L.circleMarker([latitude, longitude], {
            radius: 8,
            color: '#ffffff',
            weight: 2,
            fillColor: '#0288d1',
            fillOpacity: 1
          }).bindPopup(popup).addTo(map);
          markerCount += 1;
        });

        if (markerCount === 0) {
          throw new Error('No mappable locations were found in the Google My Maps data.');
        }

        map.setView([7.598429150691793, 0], 2);
        mapStatus.remove();
      })
      .catch(error => {
        mapStatus.textContent = 'The interactive map could not be loaded. Open the map in Google My Maps to view it.';
        console.error('Unable to initialize the Week 7 map:', error);
      });
  }

  if (!entryMatch) {
    showError('Choose a valid weekly make or reflection from the DH101 archive.');
    return;
  }

  const type = entryMatch[1] === 'makes' ? 'MAKE' : 'REFLECTION';
  const week = entryMatch[2];
  if (file === 'makes/week10.md') {
    document.body.classList.add('week10-theme');
  }
  entryType.textContent = `// ${type} // WEEK ${week}`;
  entryContent.setAttribute('aria-busy', 'true');

  fetch(file)
    .then(response => {
      if (!response.ok) {
        throw new Error(`${file} could not be loaded (HTTP ${response.status}).`);
      }
      return response.text();
    })
    .then(markdown => {
      entryContent.innerHTML = window.parseArchiveMarkdown(markdown);
      entryStatus.remove();

      const markdownTitle = entryContent.querySelector('h1');
      if (markdownTitle) {
        entryTitle.textContent = markdownTitle.textContent;
        markdownTitle.remove();
      } else {
        entryTitle.textContent = `${type === 'MAKE' ? 'Week' : 'Week'} ${Number(week)} ${type === 'MAKE' ? 'Make' : 'Reflection'}`;
      }
      document.title = `${entryTitle.textContent} // DH101`;

      if (file === 'makes/week01.md') {
        const ngramArtifact = document.getElementById('ngram-artifact');
        const ngramViewer = document.getElementById('ngram-viewer');
        const ngramOpenLink = document.getElementById('ngram-open-link');
        const ngramUrl = new URL('https://books.google.com/ngrams/graph');
        ngramUrl.search = new URLSearchParams({
          content: 'artificial intelligence',
          year_start: '1800',
          year_end: '2022',
          corpus: 'en',
          smoothing: '3'
        }).toString();

        ngramViewer.src = ngramUrl.href;
        ngramOpenLink.href = ngramUrl.href;
        ngramArtifact.hidden = false;
      } else if (file === 'makes/week04.md') {
        document.getElementById('canva-slideshow').src =
          'https://www.canva.com/design/DAHWbv5eKeg/P-b9yel7M8q3cwVam8kVcw/view?embed';
        document.getElementById('canva-artifact').hidden = false;
      } else if (file === 'makes/week05.md') {
        initializeWeek05Gif();
      } else if (file === 'makes/week06.md') {
        const voyantArtifact = document.getElementById('voyant-artifact');
        const voyantViewer = document.getElementById('voyant-viewer');
        const voyantOpenLink = document.getElementById('voyant-open-link');
        const voyantUrl = 'https://voyant-tools.org/?corpus=f0bf0c8ed1cfbb2eb1328cce54647520';

        voyantViewer.src = voyantUrl;
        voyantOpenLink.href = voyantUrl;
        voyantArtifact.hidden = false;
        initializeWeek06Analysis();
      } else if (file === 'makes/week07.md') {
        initializeWeek07Map();
      } else if (file === 'makes/week08.md') {
        const kumuArtifact = document.getElementById('week08-kumu-artifact');
        const kumuViewer = document.getElementById('week08-kumu-viewer');
        const kumuOpenLink = document.getElementById('week08-kumu-open-link');
        const kumuUrl = 'https://embed.kumu.io/9249a504c73a24cfbf6a92290c2b8d4e#untitled-map';

        kumuViewer.src = kumuUrl;
        kumuOpenLink.href = kumuUrl;
        kumuArtifact.hidden = false;
      } else if (file === 'makes/week09.md') {
        initializeWeek09Collage();
      } else if (file === 'makes/week12.md') {
        initializeWeek12Slideshow();
      } else if (file === 'makes/week13.md') {
        initializeWeek13Email();
      }

      entryContent.setAttribute('aria-busy', 'false');
    })
    .catch(error => {
      const guidance = window.location.protocol === 'file:'
        ? 'Browsers block loading archive files directly from disk. Open the site through a local web server or GitHub Pages.'
        : error.message;
      showError(guidance);
      entryContent.setAttribute('aria-busy', 'false');
    });
})();
