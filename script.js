// =====================================================================
// NOTABLE FIGURES — physics pills with resize handling + DOM bio overlay
// =====================================================================

(function () {
  const container = document.getElementById('physics-container');
  const overlay = document.getElementById('bio-overlay');
  const bioNameEl = document.getElementById('bio-name');
  const bioDatesEl = document.getElementById('bio-dates');
  const bioRoleEl = document.getElementById('bio-role');
  const bioImageEl = document.getElementById('bio-image');
  const bioTextEl = document.getElementById('bio-text');
  const bioCloseBtn = document.getElementById('bio-close');
  const indexOverlay = document.getElementById('index-overlay');
  const indexOpenBtn = document.getElementById('index-open');
  const indexCloseBtn = document.getElementById('index-close');
  const indexListEl = document.getElementById('index-list');

  // ---- Data ----
  const bios = {
    'Spinoza': `Born on November 24, 1632, in Amsterdam to a family of Sephardic Jews who had fled the Portuguese Inquisition, Baruch Spinoza became one of the most radical thinkers of the Enlightenment. His revolutionary ideas on rationalism, pantheism, and biblical criticism angered Amsterdam’s Jewish leadership, resulting in a fierce decree of excommunication (herem) in 1656 that claimed he was cursed "by day and by night." Unbothered by the ostracization, Spinoza turned down prestigious university chairs to lead a quiet life grinding optical lenses while writing foundational philosophical texts. "I have striven not to laugh at human actions, not to weep at them, nor to hate them, but to understand them."`,

    'Einstein': `Born on March 14, 1879, in Ulm, Germany, Albert Einstein was raised in a secular Ashkenazi family before redefining our understanding of space, time, and gravity. He fled Nazi Germany in 1933, becoming a prominent voice for world peace and Jewish causes, even being formally offered the presidency of Israel in 1952, which he gently declined. While world-famous for relativity, he won his 1921 Nobel Prize for explaining the photoelectric effect—and famously pledged the future prize money to his ex-wife as a divorce settlement years before he actually won it. "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe."`,
    
    'Freud': `Born on May 6, 1856, in Freiberg, Austrian Empire (now the Czech Republic), Sigmund Freud grew up in a Galician Jewish family and went on to pioneer psychoanalysis. Though strictly secular, Freud viewed his status as a cultural outsider as essential to his willingness to challenge societal taboos and map the unconscious mind. He spent his days in Vienna smoking 20 cigars, surrounding himself with thousands of ancient Egyptian artifacts, and briefly promoting cocaine as a miracle cure before fleeing the Nazi annexation for London in 1938. "Out of your vulnerabilities will come your strength."`,
    
    'Kafka': `orn on July 3, 1883, in Prague, Franz Kafka grew up in a German-speaking Jewish family and lived a life shaped by alienation from both Czech and German communities. He spent his days working as an exceptionally detailed insurance clerk and his nights crafting surreal modernist masterpieces about existential dread, bureaucracy, and men turning into giant insects. Later in life, he immersed himself in Yiddish theater and Hebrew studies, eventually instructing his close friend Max Brod to burn all his unpublished manuscripts upon his death—an order Brod thankfully ignored. "A book must be the axe for the frozen sea within us.",`,
    
    'Hannah Arendt': `Born on October 14, 1906, in Hanover, Germany, Hannah Arendt was raised in a secular German-Jewish family and became one of the twentieth century’s premier political theorists. Arrested by the Gestapo in 1933 for investigating anti-Semitic propaganda, she escaped to France and later the United States, where she wrote extensively on power, authority, and totalitarianism. While covering the 1961 trial of Nazi war criminal Adolf Eichmann, she coined the famous phrase "the banality of evil," sparking a ferocious debate across the global Jewish community about the nature of moral failure in bureaucratic systems. "There are no dangerous thoughts; thinking itself is dangerous."`,
    
    'Maimonides': `Born in 1138 in Córdoba, Spain, Moses ben Maimon was a Sephardic polymath who became one of the most influential Torah scholars, physicians, and codifiers in Jewish history. After fleeing religious persecution in Spain, he settled in Cairo, where he led the local Jewish community while serving as the personal physician to Saladin, the Sultan of Egypt. His masterworks successfully bridged Aristotelian logic with Jewish law, establishing a legacy so grand that his epitaph reads, "From Moses to Moses, there arose none like Moses." "Give a man a fish and you feed him for a day; teach a man to fish and you feed him for a lifetime."`,
    
    'Emmy Noether': `Mathematician who discovered Noether's theorem in physics.`,
    
    'Niels Bohr': `Nobel laureate who mapped atomic structure and quantum theory.`,
    
    'Mark Rothko': `Pioneer of Color Field abstract expressionist painting.`,
    
    'Rosalind Franklin': `Chemist whose X-rays revealed the double-helix of DNA.`,
    
    'Jonas Salk': `Medical researcher who developed the first polio vaccine.`,
    
    'Bob Dylan': `Born Robert Allen Zimmerman on May 24, 1941, in Duluth, Minnesota, Bob Dylan was raised in a tight-knit Ukrainian-Jewish community in the iron-mining town of Hibbing. He went on to revolutionize popular music, blending folk, rock, and literary poetry into a soundtrack for the 1960s counterculture and beyond. His vast body of work frequently draws on Jewish imagery, biblical storytelling, and themes of exile, earning him the 2016 Nobel Prize in Literature—an honor so secondary to his nomadic performing lifestyle that he didn't bother answering the Nobel committee's phone calls for weeks. "A hero is someone who understands the responsibility that comes with his freedom."`,
    'Marcel Proust': `Author of "In Search of Lost Time".`,
    'Lise Meitner': `Physicist who co-discovered nuclear fission.`,
    'Leonard Bernstein': `Conductor & composer of West Side Story.`,
    
    'Levi Strauss': `Born Loeb Strauss on February 26, 1829, in Buttenheim, Bavaria, Levi Strauss grew up in an Ashkenazi family facing harsh German laws that restricted Jewish trade and marriage. He emigrated to New York in 1847 and eventually made his way to San Francisco during the Gold Rush to open a dry goods business. Realizing that California miners desperately needed working pants that wouldn't tear under intense manual labor, Strauss paired heavy denim fabric with copper rivets, patented the design in 1873, and accidentally created blue jeans—the most enduring wardrobe staple in human history. "People who buy our clothes know that they get their money's worth."`,

    'Gertrude Stein': `Avant-garde writer and patron of modern art.`,
    'Paul Erdős': `Prolific mathematician with over 1,500 published works.`,
    'Marc Chagall': `Modern artist blending surrealism and folklore.`,
    
    'Carl Sagan': `Born on November 9, 1934, in Brooklyn, New York, Carl Sagan was raised by Ukrainian-Jewish immigrant parents in a working-class neighborhood. Although he grew up to become a secular astronomer who rejected organized religion, his scientific world view was infused with a deeply humanistic sense of awe and wonder. As a pioneer in exobiology, he helped craft the Golden Record sent aboard the Voyager spacecraft for potential alien civilizations and famously convinced NASA to turn Voyager 1's camera around to take the "Pale Blue Dot" photograph of Earth from 3.7 billion miles away. "We are a way for the cosmos to know itself."`,

    'Capa': `Born Endre Ernő Friedmann on October 22, 1913, in Budapest, Hungary, Robert Capa grew up in a Jewish family during an era of rising anti-Semitism. Forced to flee Hungary at age 18 after being arrested for political activism, he settled in Paris, where he and his partner Gerda Taro invented the dashing American persona "Robert Capa" to sell his photographs. Capa went on to become the defining combat photographer of the twentieth century, capturing iconic, heart-stopping images on the front lines of the Spanish Civil War and the D-Day landing at Normandy, as well as photographing the founding of the State of Israel in 1948. He famously co-founded Magnum Photos, risking his life to document war until he was killed by a landmine in Indochina in 1954. "If your pictures aren't good enough, you're not close enough."`,

    'Stan Lee': `Born Stanley Martin Lieber on December 28, 1922, in Manhattan, New York, Stan Lee was raised by working-class Jewish immigrant parents during the Great Depression. Starting as a teenager doing odd jobs at Timely Comics, he went on to co-create Spider-Man, the X-Men, the Avengers, and the Fantastic Four alongside Jewish artists like Jack Kirby and Steve Ditko. By giving superheroes human flaws, insecurities, and real-world struggles, Lee revolutionized the comic book industry and built the foundations of modern pop-culture mythology. "With great power comes great responsibility."`,

    'Jerry Seinfeld': `Born on April 29, 1954, in Brooklyn, New York, Jerry Seinfeld grew up in a secular Jewish family—the son of a Hungarian-Jewish mother and a Syrian-Jewish father. He turned observational stand-up comedy into an art form, dissecting the absurdity of mundane, everyday social rules. Alongside Larry David, he co-created Seinfeld, a landmark sitcom rooted deeply in the neurotic, fast-talking rhythm of Jewish-American humor. Despite being famously pitched as a "show about nothing," it became one of the most influential cultural juggernauts in television history, spawning endless catchphrases while Seinfeld himself remained a quintessential purist of observational comedy. "There is no such thing as fun for the whole family."`,

    'Anthony Bourdain': `Born on June 25, 1956, in New York City, Anthony Bourdain was raised in a secular family by a Jewish mother who worked as a New York Times editor. After decades working in line kitchens, he blew open the culinary world with his memoir Kitchen Confidential, transforming from a cynical chef into a globetrotting storyteller. Through his travel shows, Bourdain used food as a bridge to explore culture, conflict, and human connection, bringing radical empathy, sharp wit, and a refusal to sugarcoat reality to every corner of the world he visited. "Travel isn't always pretty. It isn't always comfortable. Sometimes it hurts, it breaks your heart. But that's OK. The journey changes you."`,

    'Emma Lazarus': `Born on July 22, 1849, in New York City, Emma Lazarus belonged to a prominent, wealthy Sephardic Jewish family with roots dating back to colonial America. A brilliant poet and activist, she became deeply involved in aiding Russian-Jewish refugees escaping persecution in the 1880s. In 1883, she penned the sonnet "The New Colossus" to raise funds for the Statue of Liberty's pedestal; her iconic words were later engraved at its base, forever defining the statue as a symbol of hope and refuge for immigrants worldwide. "Give me your tired, your poor, / Your huddled masses yearning to breathe free..."`,

    'Gene Shoemaker': `Born on April 28, 1928, in Los Angeles, California, Gene Shoemaker was raised in a Jewish family and became a pioneer of planetary science. He helped map the Moon for the Apollo landings, trained astronaut Neil Armstrong in field geology, and co-discovered the famous Comet Shoemaker-Levy 9, which spectacularly collided with Jupiter in 1994. After his death in 1997, a portion of his ashes was carried to the Moon aboard the Lunar Prospector spacecraft, making him the first and only human being ever buried on another celestial body. "Not hitting the Moon was the biggest disappointment of my life."`,

    'Garry Kasparov': `Born Garrik Kimovich Weinstein on April 13, 1963, in Baku, USSR (now Azerbaijan), Garry Kasparov was born to a Jewish father and an Armenian mother. He became the youngest undisputed World Chess Champion in history in 1985 at age 22, dominating the chess world for two decades with an intensely aggressive, dynamic playing style. His legendary 1997 match against IBM's Deep Blue supercomputer marked a watershed moment in human-AI history. After retiring from professional chess, Kasparov transitioned into a fearless pro-democracy political activist and author. "Intelligence is not a static quality; it is a dynamic capacity to adapt, learn, and overcome."`,

    'Emile Berliner': `Born on May 20, 1851, in Hanover, Germany, Emile Berliner was raised in a Jewish family before emigrating to the United States in 1870 to avoid military conscription. A self-taught inventor, Berliner revolutionized the sound industry by inventing the flat gramophone record and the record player, replacing Thomas Edison's fragile wax cylinders. His disc-based system allowed music to be mass-produced for the very first time, effectively giving birth to the modern recording industry and consumer music culture. "The disc record is the true democratic medium of sound recording."`,

    'Annie Leibovitz': `Born on October 2, 1949, in Waterbury, Connecticut, Annie Leibovitz grew up in an observant Jewish family, the daughter of a US Air Force lieutenant colonel. While studying painting at the San Francisco Art Institute, she developed a passion for photography and was hired by Rolling Stone in 1970, quickly rising to become the magazine's chief photographer. She redefined modern portraiture with her dramatic, staged, and deeply intimate visual style, capturing some of the most iconic images of the late twentieth and early twenty-first centuries—including the famous photograph of John Lennon and Yoko Ono taken just hours before Lennon's assassination, and defining covers for Vanity Fair and Vogue. Her monumental body of work has made her one of the most celebrated and influential portrait photographers in history. "A thing that you see in my pictures is that I was not afraid to fall in love with these people."`,

    'Yeshayahu Leibowitz': `Born on January 29, 1903, in Riga, Russian Empire (now Latvia), Yeshayahu Leibowitz was raised in a deeply intellectual, religious Jewish family. A true polymath who earned doctorates in both chemistry and medicine, he served for decades as a professor of biochemistry, neurophysiology, and the philosophy of science at the Hebrew University of Jerusalem. Leibowitz became one of the most provocative, fierce, and uncompromising public intellectuals in modern Israeli history. A strictly Orthodox Jew, he held a radical theological view that Judaism was defined entirely by the duty to perform divine commandments (mitzvot), stripped of mystifying sentimentality. He was an outspoken critic of post-1967 Israeli policy, coining controversial terms to warn against the moral corruption of military occupation, and famously turned down the prestigious Israel Prize in 1993 following political uproar over his unsparing public commentary. "A religious duty is performed not to achieve a human purpose, but because it is a divine command."`
  };

  const bioDetails = {
    'Spinoza': { name: 'BARUCH SPINOZA', dates: '1632-1677', role: 'PHILOSOPHER' },
    'Einstein': { name: 'ALBERT EINSTEIN', dates: '1879-1955', role: 'PHYSICIST' },
    'Freud': { name: 'SIGMUND FREUD', dates: '1856-1939', role: 'PSYCHOANALYST' },
    'Kafka': { name: 'FRANZ KAFKA', dates: '1883-1924', role: 'WRITER' },
    'Hannah Arendt': { name: 'HANNAH ARENDT', dates: '1906-1975', role: 'POLITICAL THEORIST' },
    'Maimonides': { name: 'MOSES MAIMONIDES', dates: '1138-1204', role: 'PHILOSOPHER' },
    'Emmy Noether': { name: 'EMMY NOETHER', dates: '1882-1935', role: 'MATHEMATICIAN' },
    'Niels Bohr': { name: 'NIELS BOHR', dates: '1885-1962', role: 'PHYSICIST' },
    'Mark Rothko': { name: 'MARK ROTHKO', dates: '1903-1970', role: 'ARTIST' },
    'Rosalind Franklin': { name: 'ROSALIND FRANKLIN', dates: '1920-1958', role: 'CHEMIST' },
    'Jonas Salk': { name: 'JONAS SALK', dates: '1914-1995', role: 'MEDICAL RESEARCHER' },
    'Bob Dylan': { name: 'BOB DYLAN', dates: '1941-present', role: 'SONGWRITER' },
    'Marcel Proust': { name: 'MARCEL PROUST', dates: '1871-1922', role: 'NOVELIST' },
    'Lise Meitner': { name: 'LISE MEITNER', dates: '1878-1968', role: 'PHYSICIST' },
    'Leonard Bernstein': { name: 'LEONARD BERNSTEIN', dates: '1918-1990', role: 'COMPOSER' },
    'Levi Strauss': { name: 'LEVI STRAUSS', dates: '1829-1902', role: 'ENTREPRENEUR' },
    'Gertrude Stein': { name: 'GERTRUDE STEIN', dates: '1874-1946', role: 'WRITER' },
    'Paul Erdős': { name: 'PAUL ERDOS', dates: '1913-1996', role: 'MATHEMATICIAN' },
    'Marc Chagall': { name: 'MARC CHAGALL', dates: '1887-1985', role: 'ARTIST' },
    'Carl Sagan': { name: 'CARL SAGAN', dates: '1934-1996', role: 'ASTRONOMER' },
    'Capa': { name: 'ROBERT CAPA', dates: '1913-1954', role: 'PHOTOGRAPHER' },
    'Stan Lee': { name: 'STAN LEE', dates: '1922-2018', role: 'COMIC BOOK WRITER' },
    'Jerry Seinfeld': { name: 'JERRY SEINFELD', dates: '1954-present', role: 'COMEDIAN' },
    'Anthony Bourdain': { name: 'ANTHONY BOURDAIN', dates: '1956-2018', role: 'CHEF & WRITER' },
    'Emma Lazarus': { name: 'EMMA LAZARUS', dates: '1849-1887', role: 'POET & ACTIVIST' },
    'Gene Shoemaker': { name: 'GENE SHOEMAKER', dates: '1928-1997', role: 'PLANETARY SCIENTIST' },
    'Garry Kasparov': { name: 'GARRY KASPAROV', dates: '1963-present', role: 'CHESS GRANDMASTER' },
    'Emile Berliner': { name: 'EMILE BERLINER', dates: '1851-1929', role: 'INVENTOR' },
    'Annie Leibovitz': { name: 'ANNIE LEIBOVITZ', dates: '1949-present', role: 'PHOTOGRAPHER' },
    'Yeshayahu Leibowitz': { name: 'YESHAYAHU LEIBOWITZ', dates: '1903-1994', role: 'PHILOSOPHER & SCIENTIST' }
  };

  const sortedNames = Object.keys(bios).sort((first, second) =>
    first.localeCompare(second, 'en', { sensitivity: 'base' })
  );
  const namesByInitial = Object.groupBy
    ? Object.groupBy(sortedNames, (name) => name[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase())
    : sortedNames.reduce((groups, name) => {
      const initial = name[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
      (groups[initial] ||= []).push(name);
      return groups;
    }, {});

  Object.keys(namesByInitial).sort().forEach((initial) => {
    const section = document.createElement('section');
    section.className = 'index-group';

    const heading = document.createElement('h3');
    heading.textContent = initial;
    section.appendChild(heading);

    const list = document.createElement('ul');
    namesByInitial[initial].forEach((name) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#bio';
      link.dataset.person = name;
      link.textContent = name;
      item.appendChild(link);
      list.appendChild(item);
    });
    section.appendChild(list);
    indexListEl.appendChild(section);
  });

  const palette = [
    { bg: '#00FF66', text: '#000000' },
    { bg: '#FF007A', text: '#FFFFFF' },
    { bg: '#00E5FF', text: '#000000' },
    { bg: '#FFE600', text: '#000000' },
    { bg: '#7000FF', text: '#FFFFFF' },
    { bg: '#FF5533', text: '#FFFFFF' }
  ];

  const { Engine, Render, Runner, Bodies, Body, Composite, Mouse, MouseConstraint, Events, Query, Common } = Matter;

  // ---- Engine / Render / Runner ----
  const engine = Engine.create();
  let width = container.clientWidth;
  let height = container.clientHeight;

  const render = Render.create({
    element: container,
    engine: engine,
    options: { width, height, wireframes: false, background: 'transparent' }
  });

  Render.run(render);
  const runner = Runner.create();
  Runner.run(runner, engine);

  // ---- Draw circular image buttons on top of each body ----
  Events.on(render, 'afterRender', function () {
    const context = render.context;
    const bodies = Composite.allBodies(engine.world);

    bodies.forEach((body) => {
      if (body.render.image) {
        context.save();
        context.translate(body.position.x, body.position.y);
        context.rotate(body.angle);

        const radius = body.circleRadius;
        context.beginPath();
        context.arc(0, 0, radius, 0, Math.PI * 2);
        context.clip();

        const image = body.render.image;
        const imageRatio = image.naturalWidth / image.naturalHeight;
        const imageWidth = imageRatio > 1 ? radius * 2 * imageRatio : radius * 2;
        const imageHeight = imageRatio < 1 ? radius * 2 / imageRatio : radius * 2;
        const portraitOffsetY = ['Stan Lee', 'Anthony Bourdain'].includes(body.render.text) ? radius * 0.2 : 0;
        context.filter = 'grayscale(1)';
        context.drawImage(image, -imageWidth / 2, -imageHeight / 2 + portraitOffsetY, imageWidth, imageHeight);

        context.restore();
      }
    });
  });

  // ---- Boundaries (recreated on resize) ----
  const wallOptions = { isStatic: true, render: { visible: false } };
  let ground, leftWall, rightWall;

  function createBoundaries() {
    if (ground) Composite.remove(engine.world, [ground, leftWall, rightWall]);

    ground = Bodies.rectangle(width / 2, height + 30, width + 120, 60, wallOptions);
    leftWall = Bodies.rectangle(-30, height / 2, 60, height + 120, wallOptions);
    rightWall = Bodies.rectangle(width + 30, height / 2, 60, height + 120, wallOptions);

    Composite.add(engine.world, [ground, leftWall, rightWall]);
  }

  createBoundaries();

  // ---- Circular image bodies ----
  const figureNames = Object.keys(bios);

  function getButtonRadius() {
    if (width <= 480) return 44;
    if (width <= 760) return 56;
    if (width <= 1024) return 64;
    return 72;
  }

  let buttonRadius = getButtonRadius();

  function imageFileFor(name) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `${slug}.png`;
  }

  function loadFigureImage(name, onload, onerror) {
    const image = new Image();
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const extensions = ['png', 'jpg', 'jpeg'];
    let extensionIndex = 0;

    image.onload = () => onload(image);
    image.onerror = () => {
      extensionIndex += 1;
      if (extensionIndex < extensions.length) {
        image.src = `${slug}.${extensions[extensionIndex]}`;
      } else if (onerror) {
        onerror();
      }
    };
    image.src = `${slug}.${extensions[extensionIndex]}`;
    return image;
  }

  const pills = figureNames.map((name, index) => {
    const colorScheme = palette[index % palette.length];
    const body = Bodies.circle(
      Math.random() * Math.max(1, width - buttonRadius * 2) + buttonRadius,
      -buttonRadius - index * 70,
      buttonRadius,
      {
        restitution: 0.7,
        friction: 0.2,
        angle: (Math.random() - 0.5) * 0.3,
        render: { fillStyle: colorScheme.bg, textColor: colorScheme.text, text: name }
      }
    );

    const image = loadFigureImage(name, () => {
      body.render.image = image;
    });

    return body;
  });

  Composite.add(engine.world, pills);

  // ---- Mouse dragging ----
  const mouse = Mouse.create(render.canvas);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: { stiffness: 0.2, render: { visible: false } }
  });
  Composite.add(engine.world, mouseConstraint);
  render.mouse = mouse;

  // ---- Click (not drag) opens the bio overlay ----
  let clickStartX = 0;
  let clickStartY = 0;

  Events.on(mouseConstraint, 'mousedown', function (event) {
    clickStartX = event.mouse.position.x;
    clickStartY = event.mouse.position.y;
  });

  Events.on(mouseConstraint, 'mouseup', function (event) {
    const clickedBodies = Query.point(pills, event.mouse.position);
    const body = clickedBodies[clickedBodies.length - 1];
    if (body && body.render && body.render.text) {
      const movedX = Math.abs(event.mouse.position.x - clickStartX);
      const movedY = Math.abs(event.mouse.position.y - clickStartY);

      if (movedX < 6 && movedY < 6) {
        showBio(body.render.text);
      }
    }
  });

  // ---- Bio overlay controls ----
  function showBio(name) {
    hideIndex();
    const details = bioDetails[name] || { name: name.toUpperCase(), dates: '', role: 'NOTABLE FIGURE' };
    bioNameEl.textContent = details.name;
    bioDatesEl.textContent = details.dates;
    bioRoleEl.textContent = details.role;
    bioImageEl.alt = details.name;
    bioImageEl.hidden = false;
    loadFigureImage(name, (image) => {
      bioImageEl.src = image.src;
    }, () => {
      bioImageEl.hidden = true;
    });
    bioTextEl.textContent = bios[name];
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    bioCloseBtn.focus();
  }

  function hideBio() {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function showIndex() {
    indexOverlay.classList.add('active');
    indexOverlay.setAttribute('aria-hidden', 'false');
    indexOpenBtn.setAttribute('aria-expanded', 'true');
    indexCloseBtn.focus();
  }

  function hideIndex() {
    indexOverlay.classList.remove('active');
    indexOverlay.setAttribute('aria-hidden', 'true');
    indexOpenBtn.setAttribute('aria-expanded', 'false');
  }

  indexOpenBtn.addEventListener('click', showIndex);
  indexCloseBtn.addEventListener('click', () => {
    hideIndex();
    indexOpenBtn.focus();
  });
  indexOverlay.addEventListener('click', (event) => {
    if (event.target === indexOverlay) {
      hideIndex();
      indexOpenBtn.focus();
    }
  });
  indexListEl.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-person]');
    if (!link) return;
    event.preventDefault();
    showBio(link.dataset.person);
  });

  bioCloseBtn.addEventListener('click', hideBio);

  // click on the dark backdrop (but not the card itself) dismisses
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) hideBio();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('active')) hideBio();
    else if (e.key === 'Escape' && indexOverlay.classList.contains('active')) {
      hideIndex();
      indexOpenBtn.focus();
    }
  });

  // ---- Resize handling ----
  // ResizeObserver catches container resizes even when this is embedded
  // inside an iframe/CMS block (not just full window resizes).
  function handleResize() {
    const newWidth = container.clientWidth;
    const newHeight = container.clientHeight;

    if (newWidth === width && newHeight === height) return;

    const previousRadius = buttonRadius;
    width = newWidth;
    height = newHeight;
    buttonRadius = getButtonRadius();

    if (buttonRadius !== previousRadius) {
      const scale = buttonRadius / previousRadius;
      Composite.allBodies(engine.world).forEach((body) => {
        if (!body.isStatic) Body.scale(body, scale, scale);
      });
    }

    render.canvas.width = width;
    render.canvas.height = height;
    render.options.width = width;
    render.options.height = height;

    createBoundaries();

    // Clamp any pills that would now sit outside the new bounds
    Composite.allBodies(engine.world).forEach((body) => {
      if (body.isStatic) return;
      const clampedX = Math.min(Math.max(body.position.x, buttonRadius), width - buttonRadius);
      const clampedY = Math.min(body.position.y, height - buttonRadius);
      if (clampedX !== body.position.x || clampedY !== body.position.y) {
        Body.setPosition(body, { x: clampedX, y: clampedY });
      }
    });
  }

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => handleResize());
    ro.observe(container);
  } else {
    // Fallback for older browsers
    window.addEventListener('resize', handleResize);
  }
})();
