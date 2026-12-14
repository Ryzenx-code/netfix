/* ==========================================================================
   CENTRALIZED BIRTHDAY EDITION CONFIGURATION
   Edit friendName, turningAge, logoText, profiles, memories, wishes, or
   secretGift here to update every screen across the site at once.
   ========================================================================== */
window.BIRTHDAY_CONFIG = {
  friendName: 'BESTIE',
  turningAge: '21',
  logoSrc: '/assets/logo.png',
  logoText: 'BESTIEFLIX',
  tributeVideoSrc: '', // Drop a video at /assets/birthday-tribute.mp4 and set '/assets/birthday-tribute.mp4'
  storageKey: 'nf_profiles_v3_bday',

  // Optional per-title video overrides for Home Page catalog items (e.g. { 'cw-1': '/assets/clip1.mp4' })
  catalogVideos: {},

  avatarThemes: [
    { id: 'red',    bg1: '#b81d24', bg2: '#e50914', glow: 'rgba(229, 9, 20, 0.52)' },
    { id: 'blue',   bg1: '#0071eb', bg2: '#00b4d8', glow: 'rgba(0, 180, 216, 0.48)' },
    { id: 'gold',   bg1: '#d97706', bg2: '#facc15', glow: 'rgba(250, 204, 21, 0.45)' },
    { id: 'purple', bg1: '#6d28d9', bg2: '#a855f7', glow: 'rgba(168, 85, 247, 0.50)' },
    { id: 'teal',   bg1: '#0d9488', bg2: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.46)' },
    { id: 'slate',  bg1: '#334155', bg2: '#64748b', glow: 'rgba(148, 163, 184, 0.42)' }
  ],

  profiles: [
    {
      id: 'p1',
      name: 'Birthday Star',
      pin: '1234',
      pinHint: "World's toughest password 🔐😅",
      theme: 'red',
      themeId: 'red',
      avatarImage: '/assets/p1.jpg',
      subtitle: 'Main Premiere',
      route: '/home?profile=p1',
      heroTrailerSrc: '/assets/p1-trailer.mp4',
      mainVideoSrc: '/assets/p1-video.mp4',
      isKids: false
    },
    {
      id: 'p2',
      name: 'Memories',
      pin: '2006',
      pinHint: 'Your year of birth 🍼✨',
      theme: 'blue',
      themeId: 'blue',
      avatarImage: '/assets/p2.jpg',
      subtitle: 'Seasons & Episodes',
      route: '/memories',
      heroTrailerSrc: '/assets/p2-trailer.mp4',
      mainVideoSrc: '/assets/p2-video.mp4',
      isKids: false
    },
    {
      id: 'p3',
      name: 'Squad Wishes',
      pin: '0901',
      pinHint: 'DOB of yours DDMM 🎂🎈',
      theme: 'gold',
      themeId: 'gold',
      avatarImage: '/assets/p3.jpg',
      subtitle: 'Cast & Crew Notes',
      route: '/wishes',
      heroTrailerSrc: '/assets/p3-trailer.mp4',
      mainVideoSrc: '/assets/p3-video.mp4',
      isKids: false
    },
    {
      id: 'p4',
      name: 'Secret Vault',
      pin: '2203',
      pinHint: 'My DOB DDMM 🤫📅',
      theme: 'purple',
      themeId: 'purple',
      avatarImage: '/assets/p4.jpg',
      subtitle: 'Post-Credits Surprise',
      route: '/secret',
      heroTrailerSrc: '/assets/p4-trailer.mp4',
      mainVideoSrc: '/assets/p4-video.mp4',
      adVideoSrc: '',
      isKids: false
    }
  ],

  hero: {
    backdrop: '/src/assets/images/birthday_hero_backdrop_1797237002448.jpg',
    maturity: 'VIP 21+',
    match: '100% Match',
    year: 2026,
    duration: 'Limited Series',
    synopsis:
      'Twenty-one seasons of unfiltered laughter, spontaneous midnight runs, and unforgettable plot twists. Press play for the birthday premiere, or open More Info to read your personal letter.',
    birthdayLetter:
      'Happy 21st Birthday, BESTIE! From chaotic late-night diner talks to golden-hour road trips where we missed every single exit, you turn ordinary days into scenes worth rewatching forever. Thank you for being the kind of friend who shows up with zero hesitation, laughs the loudest in the room, and makes everyone around you feel seen. Here is to Season 21 being your boldest, happiest, most iconic chapter yet — and remember, every profile on this site holds a different piece of your birthday gift.',
    cast: 'BESTIE, Maya, Alex, Sam, Priya, Jordan, The Entire Squad',
    genres: ['Birthday Special', 'Limited Series', 'Heartfelt', 'Unforgettable'],
    mood: 'Iconic, Warm, Chaotic Good'
  },

  memories: [
    {
      id: 'mem-1',
      season: 1,
      episode: 1,
      title: 'The Golden Hour Detour',
      date: 'May 2023',
      duration: '42m',
      location: 'Pacific Coast Highway',
      caption:
        'We missed the turnoff twice, ran out of aux cord battery, and somehow stumbled onto the single best sunset overlook of the entire summer. Still undefeated.',
      image: '/src/assets/images/memory_roadtrip_1797237004262.jpg'
    },
    {
      id: 'mem-2',
      season: 1,
      episode: 2,
      title: '2 AM Milkshakes in the Rain',
      date: 'November 2023',
      duration: '51m',
      location: 'Corner Booth Diner',
      caption:
        'After the rain ruined our original plan, we claimed the back booth for three hours over fries and strawberry shakes and solved absolutely none of our life problems.',
      image: '/src/assets/images/memory_midnight_diner_1797237004149.jpg'
    },
    {
      id: 'mem-3',
      season: 1,
      episode: 3,
      title: 'Front Row & No Voices Left',
      date: 'July 2024',
      duration: '1h 18m',
      location: 'Summer Open-Air Stage',
      caption:
        'Standing in the twilight crowd screaming every encore word off-key. Neither of us could speak the next morning and it was worth every second.',
      image: '/src/assets/images/memory_concert_night_1797237006122.jpg'
    },
    {
      id: 'mem-4',
      season: 2,
      episode: 4,
      title: 'Sparks Under a Clear Sky',
      date: 'October 2024',
      duration: '47m',
      location: 'North Cove Beach',
      caption:
        'Wrapped in borrowed blankets around a driftwood fire trading predictions for where we would be in five years. Everything felt infinite that night.',
      image: '/src/assets/images/memory_bonfire_beach_1797237004106.jpg'
    },
    {
      id: 'mem-5',
      season: 2,
      episode: 5,
      title: 'The Backyard Toast',
      date: 'August 2025',
      duration: '36m',
      location: 'String-Light Patio',
      caption:
        'Raising glasses under warm fairy lights to celebrate every win big and small. You always bring the kind of warmth that turns any table into home.',
      image: '/src/assets/images/memory_patio_toast_1797237005573.jpg'
    },
    {
      id: 'mem-6',
      season: 2,
      episode: 6,
      title: 'Season 21 Rooftop Premiere',
      date: 'December 2026',
      duration: 'Special',
      location: 'City Skyline Rooftop',
      caption:
        'Candles lit, skyline glowing, and the whole cast assembled. Welcome to Season 21 — the best episodes are still ahead of you.',
      image: '/src/assets/images/birthday_hero_backdrop_1797237002448.jpg'
    }
  ],

  wishes: [
    {
      id: 'wish-1',
      from: 'Maya Lin',
      role: 'Day One',
      initials: 'ML',
      accent: 'linear-gradient(135deg, #b81d24 0%, #e50914 100%)',
      image: '/src/assets/images/memory_patio_toast_1797237005573.jpg',
      message:
        'Happy 21st! Watching you grow into the fearless, hilarious, deeply kind person you are today has been my favorite show to follow. Never lose your spark — and never stop texting me at 1 AM with wild ideas.'
    },
    {
      id: 'wish-2',
      from: 'Alex Rivera',
      role: 'Road Trip Co-Pilot',
      initials: 'AR',
      accent: 'linear-gradient(135deg, #0071eb 0%, #00b4d8 100%)',
      image: '/src/assets/images/memory_roadtrip_1797237004262.jpg',
      message:
        'To the only navigator who can turn a 20-minute drive into an unforgettable two-hour coastal adventure: may your 21st year be packed with open roads, great playlists, and zero flat tires.'
    },
    {
      id: 'wish-3',
      from: 'Priya Nair',
      role: 'College Crew',
      initials: 'PN',
      accent: 'linear-gradient(135deg, #d97706 0%, #facc15 100%)',
      image: '/src/assets/images/memory_midnight_diner_1797237004149.jpg',
      message:
        'If there were an award for showing up with iced coffee right when someone needs it most, you would sweep every category. So grateful for our late-night diner talks. Happy 21st birthday!'
    },
    {
      id: 'wish-4',
      from: 'Sam Chen',
      role: 'Concert Buddy',
      initials: 'SC',
      accent: 'linear-gradient(135deg, #6d28d9 0%, #a855f7 100%)',
      image: '/src/assets/images/memory_concert_night_1797237006122.jpg',
      message:
        'Already scouting our next summer festival lineup for Season 21. Nobody brings better energy to a crowd than you. Wishing you a year full of front-row moments and zero Monday blues.'
    },
    {
      id: 'wish-5',
      from: 'Jordan Brooks',
      role: 'Squad Producer',
      initials: 'JB',
      accent: 'linear-gradient(135deg, #0d9488 0%, #2dd4bf 100%)',
      image: '/src/assets/images/memory_bonfire_beach_1797237004106.jpg',
      message:
        'From beach bonfires to chaotic group chats, you are the glue that keeps this whole crew laughing. Here is to celebrating you properly tonight and all year long!'
    },
    {
      id: 'wish-6',
      from: 'Elena & Crew',
      role: 'Executive Producers',
      initials: 'EC',
      accent: 'linear-gradient(135deg, #334155 0%, #64748b 100%)',
      image: '/src/assets/images/birthday_hero_backdrop_1797237002448.jpg',
      message:
        'Twenty-one looks incredible on you. Take up space, chase every bold dream on your list, and never forget you have a whole cast cheering from the front row.'
    }
  ],

  secretGift: {
    headline: 'You Unlocked the Post-Credits Surprise!',
    revealMessage:
      'Pack your favorite weekend bag — your real birthday gift is a surprise dinner + weekend getaway planned completely on us. No itineraries to stress over, just good food, great views, and your favorite people. Redeem your VIP pass below whenever you are ready.',
    giftCodeOrLink: 'BESTIE-21-VIP-PASS'
  },

  /* Helper: Render PNG logo inside #custom-logo with Netflix-red text fallback */
  renderLogo(el) {
    if (!el) return;
    el.innerHTML = '';

    const altText = this.logoText || 'BESTIEFLIX';
    const renderTextFallback = () => {
      el.innerHTML = '';
      el.style.width = 'auto';
      el.style.height = '30px';
      el.style.overflow = 'visible';
      const span = document.createElement('span');
      span.textContent = altText;
      span.style.cssText =
        "font-family: 'Netflix Sans', 'Helvetica Neue', Arial, sans-serif; " +
        'font-size: 22px; font-weight: 900; letter-spacing: 0.04em; ' +
        'color: #e50914; text-transform: uppercase; line-height: 1; ' +
        'white-space: nowrap; display: inline-block; ' +
        'text-shadow: 0 2px 10px rgba(229, 9, 20, 0.28);';
      el.appendChild(span);
    };

    if (!this.logoSrc) {
      renderTextFallback();
      return;
    }

    el.style.width = '118px';
    el.style.height = '36px';
    el.style.overflow = 'hidden';
    el.style.display = 'flex';
    el.style.alignItems = 'center';
    el.style.justifyContent = 'center';

    const img = document.createElement('img');
    img.src = this.logoSrc;
    img.alt = altText;
    img.className = 'logo-img';
    img.style.cssText =
      'height: 82px; width: auto; max-width: none; object-fit: contain; display: block; flex-shrink: 0;';
    img.onerror = () => {
      img.onerror = null;
      renderTextFallback();
    };
    el.appendChild(img);
  },

  getTheme(themeId) {
    return this.avatarThemes.find((t) => t.id === themeId) || this.avatarThemes[0];
  },

  renderAvatarSVG(profile, uidSuffix = 'av') {
    const theme = this.getTheme(profile.themeId || (profile.theme && profile.theme.id) || profile.theme);
    const gradId = `bf_grad_${profile.id || 'p'}_${uidSuffix}`;
    return `
      <svg class="avatar-svg" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.bg1}" />
            <stop offset="100%" stop-color="${theme.bg2}" />
          </linearGradient>
        </defs>
        <rect width="160" height="160" fill="url(#${gradId})" />
        <circle cx="52" cy="64" r="10.5" fill="#ffffff" />
        <circle cx="108" cy="64" r="10.5" fill="#ffffff" />
        <path d="M44 98 C58 124, 102 124, 116 98" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round" />
      </svg>
    `;
  },

  /* Helper: Build ordered candidate image URLs so .jpg / .jpeg / .png / .webp all work automatically */
  getAvatarCandidates(profile) {
    if (!profile) return [];
    const configMatch = Array.isArray(this.profiles)
      ? this.profiles.find((p) => p.id === profile.id)
      : null;
    const list = [];
    const add = (url) => {
      const clean = typeof url === 'string' ? url.trim() : '';
      if (clean && !list.includes(clean)) list.push(clean);
    };

    const primary = (profile.avatarImage || (configMatch && configMatch.avatarImage) || '').trim();
    if (primary) {
      add(primary);
      const base = primary.replace(/\.(jpe?g|png|webp|avif)$/i, '');
      if (base !== primary) {
        ['.jpg', '.jpeg', '.png', '.webp'].forEach((ext) => add(base + ext));
      }
    }

    if (profile.id) {
      const id = String(profile.id);
      ['.jpg', '.jpeg', '.png', '.webp'].forEach((ext) => add(`/assets/${id}${ext}`));
      const numMatch = id.match(/^p(\d+)$/i);
      if (numMatch) {
        const n = numMatch[1];
        ['.jpg', '.jpeg', '.png', '.webp'].forEach((ext) => add(`/assets/profile${n}${ext}`));
      }
    }
    return list;
  },

  /* Helper: Render circular profile photo with automatic multi-format & SVG fallback */
  renderAvatar(container, profile, uidSuffix = 'av') {
    if (!container || !profile) return;
    const candidates = this.getAvatarCandidates(profile);

    const renderFallback = () => {
      container.innerHTML = this.renderAvatarSVG(profile, uidSuffix);
    };

    if (!candidates.length) {
      renderFallback();
      return;
    }

    container.innerHTML = '';
    const img = document.createElement('img');
    img.alt = profile.name || 'Profile avatar';
    img.style.cssText = 'width:100%; height:100%; object-fit:cover; display:block;';

    let idx = 0;
    const tryNext = () => {
      idx += 1;
      if (idx < candidates.length) {
        img.src = candidates[idx];
      } else {
        img.removeEventListener('error', tryNext);
        renderFallback();
      }
    };

    img.addEventListener('error', tryNext);
    img.src = candidates[0];
    container.appendChild(img);
  }
};
