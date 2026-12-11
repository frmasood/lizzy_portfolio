function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function link(href, value, className) {
  const node = element("a", className, value);
  node.href = href;
  return node;
}

function description(text) {
  const paragraph = element("p", "project-description");
  text.split(/\*([^*]+)\*/g).forEach((part, index) => {
    paragraph.append(index % 2 ? element("em", "", part) : part);
  });
  return paragraph;
}

function image(item, folder, { small = false, lazy = true, alt = item.alt ?? item.title ?? "" } = {}) {
  const picture = element("img");
  picture.src = "assets/" + folder + "/" + (small && item.thumbnail ? item.thumbnail : item.file);
  picture.width = item.width;
  picture.height = item.height;
  picture.alt = alt;
  picture.loading = lazy ? "lazy" : "eager";
  picture.decoding = "async";
  return picture;
}

function gallerySections(project) {
  return project.gallerySections ?? [{ items: project.gallery, rows: project.galleryRows, posterGrid: project.posterGrid }];
}

function coversFor(project) {
  const illustrations = [...(project.coverImages ?? []), ...gallerySections(project).flatMap(section => section.items)];
  return project.covers
    .slice(0, 3)
    .map(cover => [cover].flat().map(id => illustrations.find(item => item.id === id)).filter(Boolean))
    .filter(items => items.length);
}

function fullTitle(project) {
  return project.subtitle ? project.title + " | " + project.subtitle : project.title;
}

function artworkFigure(item, folder, { mediaLine, lazy, open } = {}) {
  const figure = element("figure", "artwork");
  const picture = image(item, folder, { lazy });
  if (open) {
    const trigger = element("button", "artwork-open");
    trigger.type = "button";
    trigger.setAttribute("aria-label", "Enlarge " + item.title);
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.append(picture);
    trigger.addEventListener("click", () => open(item, mediaLine, trigger));
    figure.append(trigger);
  } else {
    figure.append(picture);
  }
  if (item.title) {
    const caption = element("figcaption", "artwork-caption");
    const title = element("span", "artwork-title");
    if (item.titleZh) {
      const chineseTitle = element("span", "", item.titleZh);
      chineseTitle.lang = "zh-Hans";
      title.append(chineseTitle, " · ");
    }
    title.append(item.title);
    caption.append(title);
    if (mediaLine) caption.append(element("span", "artwork-medium", mediaLine));
    figure.append(caption);
  }
  return figure;
}

function illustrationRows(section) {
  let start = 0;
  return (section.rows ?? section.items.map(() => 1)).map(count => {
    const row = section.items.slice(start, start + count);
    start += count;
    return row;
  });
}

function renderIllustrations(section, rows, folder, aligned, eager) {
  const gallery = element("section", "case-gallery");
  gallery.setAttribute("aria-label", section.label ?? section.title ?? "Project illustrations");
  if (section.title) gallery.append(element("h2", "case-gallery-title", section.title));
  rows.forEach((items, rowIndex) => {
    const row = element("div", "case-image-row");
    if (items.length === 1 && items[0].naturalSize) row.classList.add("case-image-row--natural");
    if (aligned) {
      row.style.setProperty("--case-row-columns", items.map(item => `minmax(0, ${item.width / item.height}fr)`).join(" "));
    } else if (items.length > 1) {
      row.classList.add(section.posterGrid ? "case-image-row--posters" : "case-image-row--gifs");
      if (section.posterGrid) {
        row.style.setProperty("--poster-ratio", items[0].width / items[0].height);
        row.style.setProperty("--poster-native-width", items[0].width + "px");
      }
    }
    items.forEach((item, index) => {
      row.append(artworkFigure(item, folder, { lazy: !eager || rowIndex > 0 || index > 0 }));
    });
    gallery.append(row);
  });

  return gallery;
}

function renderProjects(container) {
  projects.filter(project => !project.hidden).forEach((project, index) => {
    const url = "project.html?project=" + encodeURIComponent(project.id);
    const row = element("article", "project-row");
    row.id = project.id;
    const text = element("div", "project-row-copy");
    const title = element("h2", "project-row-title");
    const titleLink = link(url, project.title);
    if (project.subtitle) titleLink.append(element("span", "project-row-subtitle", project.subtitle));
    title.append(titleLink);
    text.append(title, element("p", "project-year", project.year), description(project.collectionDescription),
      link(url, "View project", "text-link"));

    const covers = element("div", "project-covers");
    const folder = project.imageFolder ?? "work";
    coversFor(project).forEach(items => {
      const [first] = items;
      const collage = items.length > 1;
      const cover = link(url, "", collage ? "project-cover project-cover--collage" : "project-cover");
      cover.setAttribute("aria-label", "View " + project.title + " — " +
        (collage ? "Early concept sketches" : first.title ?? first.alt));
      cover.style.flexGrow = collage ? 1 : first.width / first.height;
      cover.append(...items.map(item => image(item, folder, { small: true, lazy: index > 0 })));
      covers.append(cover);
    });
    if (!covers.children.length) covers.append(element("p", "empty-message", "Cover image pending."));
    row.append(text, covers);
    container.append(row);
  });
}

function renderProject(container) {
  const id = new URLSearchParams(location.search).get("project");
  const project = projects.find(item => item.id === id && !item.hidden);
  if (!project) {
    container.append(element("h1", "page-title", "Project not found"));
    return;
  }

  document.title = fullTitle(project) + " | Lizzy Li";
  const backUrl = "work.html#" + encodeURIComponent(project.id);
  const navLink = document.querySelector('.site-nav a[href="work.html"]');
  navLink.setAttribute("aria-current", "true");
  navLink.href = backUrl;
  document.querySelector(".project-page > .back-link").href = backUrl;
  const intro = element("div", "case-intro");
  const heading = element("div", "case-heading");
  heading.append(element("h1", "page-title", project.title));
  if (project.subtitle) heading.append(element("p", "case-subtitle", project.subtitle));
  heading.append(element("p", "project-year", project.year));
  const copy = element("div", "case-description");
  copy.append(...project.detailDescription.map(description));
  intro.append(heading, copy);
  container.append(intro);

  const folder = project.imageFolder ?? "work";
  const sections = gallerySections(project);
  const rows = sections.map(illustrationRows);
  const galleries = element("div", "case-galleries");
  if (project.alignGallery) {
    const rowRatios = rows.flat()
      .filter(row => row.some(item => !item.naturalSize))
      .map(row => row.reduce((ratio, item) => ratio + item.width / item.height, 0));
    galleries.classList.add("case-galleries--aligned");
    if (rowRatios.length) galleries.style.setProperty("--gallery-ratio", Math.min(...rowRatios));
  }
  sections.forEach((section, index) => {
    if (section.items.length) galleries.append(renderIllustrations(section, rows[index], folder, project.alignGallery, index === 0));
  });
  if (galleries.children.length) container.append(galleries);
  container.append(link(backUrl, "Back to commercial work", "back-link case-end"));
}

function createPaintingViewer() {
  const dialog = document.querySelector("#art-lightbox");
  const stage = dialog.querySelector(".lightbox-stage");
  const title = dialog.querySelector("#lightbox-title");
  const medium = dialog.querySelector(".lightbox-medium");
  const count = dialog.querySelector(".lightbox-count");
  const previous = dialog.querySelector("[data-previous]");
  const next = dialog.querySelector("[data-next]");
  const picture = stage.querySelector(".lightbox-image");
  const earlier = stage.querySelector(".lightbox-thumbnails--before");
  const later = stage.querySelector(".lightbox-thumbnails--after");
  let photos = [];
  let thumbnails = [];
  let index = 0;
  let opener;
  let swipeStart;

  function showPhoto(photoIndex) {
    const active = document.activeElement;
    const hadThumbnailFocus = earlier.contains(active) || later.contains(active);
    index = photoIndex;
    const photo = photos[index];
    picture.width = photo.width;
    picture.height = photo.height;
    picture.alt = photo.alt || title.textContent;
    picture.src = "assets/art/" + photo.file;
    count.textContent = (index + 1) + " / " + photos.length;
    const previousThumbnails = thumbnails.slice(0, index);
    const nextThumbnails = thumbnails.slice(index + 1);
    earlier.style.setProperty("--thumbnail-count", previousThumbnails.length);
    later.style.setProperty("--thumbnail-count", nextThumbnails.length);
    earlier.replaceChildren(...previousThumbnails);
    later.replaceChildren(...nextThumbnails);
    if (hadThumbnailFocus) picture.focus({ preventScroll: true });
  }

  function step(direction) {
    if (photos.length < 2) return;
    showPhoto((index + direction + photos.length) % photos.length);
  }

  function bindControl(control, activate) {
    control.addEventListener("click", activate);
    control.addEventListener("touchend", event => {
      const { clientX, clientY } = event.changedTouches[0];
      if (event.touches.length || !control.contains(document.elementFromPoint(clientX, clientY))) return;
      // Some mobile browsers suppress their synthetic click directly after a swipe.
      event.preventDefault();
      control.click();
    }, { passive: false });
  }

  bindControl(dialog.querySelector("[data-close]"), () => dialog.close());
  bindControl(previous, () => step(-1));
  bindControl(next, () => step(1));
  dialog.addEventListener("click", event => {
    if (event.target === dialog || event.target === stage) dialog.close();
  });
  dialog.addEventListener("close", () => {
    swipeStart = null;
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener("keydown", event => {
    if (photos.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  });
  picture.addEventListener("pointerdown", event => {
    swipeStart = event.pointerType === "touch" && event.isPrimary && photos.length > 1 ? event : null;
  });
  picture.addEventListener("pointerup", event => {
    if (event.pointerId !== swipeStart?.pointerId) return;
    const dx = event.clientX - swipeStart.clientX;
    const dy = event.clientY - swipeStart.clientY;
    swipeStart = null;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  });
  picture.addEventListener("pointercancel", () => { swipeStart = null; });

  return (painting, mediaLine, trigger) => {
    photos = [painting, ...(painting.additionalImages || [])];
    opener = trigger;
    title.textContent = painting.title;
    medium.textContent = mediaLine;
    const multiple = photos.length > 1;
    stage.classList.toggle("lightbox-stage--multi", multiple);
    previous.hidden = next.hidden = count.hidden = earlier.hidden = later.hidden = !multiple;
    thumbnails = multiple ? photos.map((photo, photoIndex) => {
      const thumbnail = element("button", "lightbox-thumbnail");
      thumbnail.type = "button";
      thumbnail.setAttribute("aria-label", "Show image " + (photoIndex + 1) + " of " + photos.length);
      thumbnail.append(image(photo, "art", { small: true, lazy: false, alt: "" }));
      bindControl(thumbnail, () => showPhoto(photoIndex));
      return thumbnail;
    }) : [];
    showPhoto(0);
    dialog.showModal();
  };
}

function renderPaintings(gallery) {
  const widestCoverRatio = Math.max(...paintings.map(item => item.width / item.height));
  gallery.style.setProperty("--widest-cover-ratio", widestCoverRatio);

  const seriesBar = document.querySelector("#series");
  const status = document.querySelector("#gallery-status");
  const captionNote = document.querySelector(".caption-note");
  const open = createPaintingViewer();
  const filters = [{ id: "all", name: "All" }, ...series];
  const buttons = filters.map(filter => {
    const button = element("button", "series-button", filter.name);
    button.type = "button";
    button.setAttribute("aria-controls", gallery.id);
    button.addEventListener("click", () => select(filter, true));
    seriesBar.append(button);
    return button;
  });

  function select(filter, userClicked = false) {
    buttons.forEach((button, index) => {
      button.setAttribute("aria-pressed", String(filters[index].id === filter.id));
    });
    const works = filter.id === "all" ? paintings : paintings.filter(item => item.series.includes(filter.id));
    const figures = works.map((item, index) => {
      const worksLabel = item.workCount ? item.workCount + " works" : "";
      const mediaLine = [worksLabel, item.medium, item.size].filter(Boolean).join(" / ");
      const figure = artworkFigure(item, "art", { mediaLine, lazy: index >= 5, open });
      figure.style.setProperty("--cover-ratio", item.width / item.height);
      return figure;
    });
    gallery.replaceChildren(...figures);
    captionNote.hidden = !works.length;
    if (!works.length) gallery.append(element("p", "empty-message", "No paintings in this series yet."));
    status.textContent = works.length + (works.length === 1 ? " painting shown." : " paintings shown.");

    if (userClicked && gallery.getBoundingClientRect().top < seriesBar.getBoundingClientRect().bottom) {
      gallery.scrollIntoView({ block: "start" });
    }
  }

  select(filters[0]);
}

const projectsContainer = document.querySelector("#projects");
const projectContainer = document.querySelector("#project");
const paintingGallery = document.querySelector("#gallery");
if (projectsContainer) renderProjects(projectsContainer);
if (projectContainer) renderProject(projectContainer);
if (paintingGallery) renderPaintings(paintingGallery);
