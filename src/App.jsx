import React from 'react';
import PropTypes from 'prop-types';
import TestimonialSwiper from './components/TestimonialSwiper.jsx';
import FeaturedProject from './components/FeaturedProject.jsx';
import ContactForm from './components/ContactForm.jsx';
import CreepyEyeBackground from './components/CreepyEyeBackground.jsx';
import Hexagon3dBackground from './components/Hexagon3dBackground.jsx';
import BirdsBackground from './components/BirdsBackground.jsx';
import { toggle, smoothScroll } from './utils/general.js';
import {
  ABOVE_FOLD_TEXT_SHIMMERS,
  DEBUG_UI,
  liquid_glass_opacity,
  MENU_BAR_STAYS_AT_TOP,
  ME_ANIMATION_STYLE,
  ME_ANIMATION_STYLES,
  USE_NEW_PICTURE,
} from './constants.ts';
import { BACKGROUND_CONFIGS, DEFAULT_BACKGROUND_ID } from './background-configs.ts';

import VincentDemoLiteMp4 from './assets/videos/new-vincent-dunn-demo-downscaled-lite.mp4';
import VincentDemoHeavyMp4 from './assets/videos/new-vincent-dunn-demo-downscaled-heavy.mp4';
import CheckItOutDemoLiteMp4 from './assets/videos/checkitout-demo-downscaled-lite.mp4';
import CheckItOutDemoHeavyMp4 from './assets/videos/checkitout-demo-downscaled-heavy.mp4';
import ChessHelperDemoLiteMp4 from './assets/videos/chess-helper-demo-downscaled-lite.mp4';
import ChessHelperDemoHeavyMp4 from './assets/videos/chess-helper-demo-downscaled-heavy.mp4';
import IntentionSetterDemoLiteMp4 from './assets/videos/intention-setter-demo-downscaled-lite.mp4';
import IntentionSetterDemoHeavyMp4 from './assets/videos/intention-setter-demo-downscaled-heavy.mp4';

import VincentPoster from './assets/vincent-dunn-poster.png';
import CheckItOutPoster from './assets/checkitout-poster.png';
import ChessHelperPoster from './assets/chess-helper-poster.png';
import IntentionSetterPoster from './assets/intention-setter-poster.png';
import RayTracerPoster from './assets/ray-tracer-poster.png';
import FinmarkPoster from './assets/finmark-partners-poster.jpg';

import Resume from './assets/HenryDeutschResume.pdf';
import FancyHeadshot from './assets/headshot_fancy_small.png';
import HeadshotNew from './assets/headshot-new.png';
import HeadshotFlyerLite from './assets/headshot-new-flyer-lite.webp';

import 'swiper/css';

const THEME_STORAGE_KEY = 'site-theme-id';
const UI_MODE_STORAGE_KEY = 'ui-mode-pref-v2';
const UI_LIGHT = 'light';
const UI_DARK = 'dark';
const PROJECT_REVEAL_THRESHOLD = 0.12;
const PROJECT_REVEAL_ROOT_MARGIN = '-72px 0px -10% 0px';
const ME_ANIMATION_CLASS_BY_STYLE = {
  [ME_ANIMATION_STYLES.ME_ANIMATION_ABOVE_FOLD]: 'me-animation-above-fold',
  [ME_ANIMATION_STYLES.MOVE_VIDEOS]: 'me-animation-move-videos',
};
const ME_ANIMATION_CLASS = ME_ANIMATION_CLASS_BY_STYLE[ME_ANIMATION_STYLE] || ME_ANIMATION_CLASS_BY_STYLE[ME_ANIMATION_STYLES.ME_ANIMATION_ABOVE_FOLD];
const HERO_FLYING_ME_RATE_EASE_MS = 650;
const HERO_HOVER_TARGET_POLL_MS = 80;
const WORKED_AT_LINKS = [
  { name: 'Tenex', href: 'https://tenex.co/' },
  { name: 'NewForm', href: 'https://www.newform.com/' },
  { name: 'KnoWhiz', href: 'https://www.knowhiz.us/' },
  { name: 'HF Engineering', href: 'https://helpfulengineering.org/' },
];
const HERO_PROJECT_LINKS = {
  chess: 'https://chess-helper-frontend-production.up.railway.app/',
  intention: 'https://intention-setting-production.up.railway.app/henrymdeutsch',
  vincent: 'https://www.vincentdunn.com',
  checkout: 'https://devpost.com/software/check-it-out',
};
const VIDEO_TYPE_MP4 = 'video/mp4';
const HERO_VIDEO_PRIORITY_GRACE_MS = 1500;
const HERO_VIDEO_FALLBACK_TIMEOUT_MS = 3000;
const HERO_VIDEO_IDS = ['chess', 'intention', 'vincent', 'checkout'];
const PROJECT_VIDEO_SOURCES = {
  chess: {
    lite: [
      { src: ChessHelperDemoLiteMp4, type: VIDEO_TYPE_MP4 },
    ],
    heavy: [
      { src: ChessHelperDemoHeavyMp4, type: VIDEO_TYPE_MP4 },
    ],
  },
  intention: {
    lite: [
      { src: IntentionSetterDemoLiteMp4, type: VIDEO_TYPE_MP4 },
    ],
    heavy: [
      { src: IntentionSetterDemoHeavyMp4, type: VIDEO_TYPE_MP4 },
    ],
  },
  vincent: {
    lite: [
      { src: VincentDemoLiteMp4, type: VIDEO_TYPE_MP4 },
    ],
    heavy: [
      { src: VincentDemoHeavyMp4, type: VIDEO_TYPE_MP4 },
    ],
  },
  checkout: {
    lite: [
      { src: CheckItOutDemoLiteMp4, type: VIDEO_TYPE_MP4 },
    ],
    heavy: [
      { src: CheckItOutDemoHeavyMp4, type: VIDEO_TYPE_MP4 },
    ],
  },
};
const PROJECT_TYPES = [
  { id: 'freelance', label: 'Freelance' },
  { id: 'hobby', label: 'Hobby projects' },
];
const FEATURED_PROJECTS = [
  {
    id: 'chess',
    category: 'hobby',
    card: {
      sources: PROJECT_VIDEO_SOURCES.chess.heavy,
      poster: ChessHelperPoster,
      alt: 'Chess Helper project demo',
      title: 'ChessHelper: An Interactive Way to Practice Chess Theory',
      description: 'Full stack web app for practicing chess opening theory. Users can sign in, save projects, and go through an interactive tutorial. Features move validation, progress tracking, and configurable practice settings like playing as either color. Built node/tree based PGN parsing logic.',
      eyebrow: 'Case study 01 / Product engineering',
      tags: ['React', 'Node', 'Chess logic', 'Product UX'],
      callToAction: 'View Project',
      callToActionLink: 'https://chess-helper-frontend-production.up.railway.app/',
      secondCallToAction: 'View GitHub',
      secondCallToActionLink: 'https://github.com/henry-md/chess-helper',
    },
  },
  {
    id: 'intention',
    category: 'hobby',
    card: {
      sources: PROJECT_VIDEO_SOURCES.intention.heavy,
      poster: IntentionSetterPoster,
      alt: 'Intention Setter project',
      title: 'Intention Setter: Set Limits On Chrome Websites',
      description: 'Chrome extension to help set and track limits across websites to avoid doomscrolling. Manifest V3 architecture with a service worker tracking active timers, content scripts monitoring page visibility, and real-time Firebase sync to persist usage data and rules across devices. Users can view analytics on a Next.js dashboard to visualize browsing patterns.',
      eyebrow: 'Chrome extension / Behavior design',
      tags: ['Chrome API', 'Next.js', 'Analytics', 'Firebase'],
      callToAction: 'View My Usage',
      callToActionLink: 'https://intention-setting-production.up.railway.app/henrymdeutsch',
      secondCallToAction: 'View GitHub',
      secondCallToActionLink: 'https://github.com/henry-md/intention-setting',
      thirdCallToAction: 'Chrome Web Store',
      thirdCallToActionLink: 'https://chromewebstore.google.com/detail/intention-setting/fnemliooiheogciefhmbiknheoeflaal?authuser=0&hl=en',
    },
  },
  {
    id: 'ray-tracer',
    category: 'hobby',
    card: {
      poster: RayTracerPoster,
      alt: 'Ray Tracer project',
      title: 'Ray Tracer in C++',
      description: 'Built ray tracing engine with C++, OpenGL, and multithreading, achieving a 2.5x speedup over the single-thread approach. Engineered a 3D rendering pipeline with GLSL shaders and computational geometry intersection algorithms. Developed Phong illumination with quaternion camera controls, bilinear texture mapping, and ray shadow systems.',
      eyebrow: 'Systems / Graphics',
      tags: ['OpenGL', 'GLSL', 'Multithreading', 'Geometry'],
      callToAction: 'View GitHub',
      callToActionLink: 'https://github.com/henry-md/ray-tracer',
    },
  },
  {
    id: 'vincent',
    category: 'freelance',
    card: {
      sources: PROJECT_VIDEO_SOURCES.vincent.heavy,
      poster: VincentPoster,
      alt: 'Vincent Dunn website demo',
      title: "Vincent Dunn's Website",
      description: 'Improved SEO, increasing traffic from under 100 to over 3.6K visits per month and book royalties from $8K to roughly $24K YoY. Used a custom Java-based PDF parser to extract structured content from 200+ pages and generate HTML and CSS layouts.',
      eyebrow: 'SEO rebuild / Revenue impact',
      tags: ['SEO', 'Java parser', 'Static content', 'UX rewrite'],
      callToAction: 'View Site',
      callToActionLink: 'https://www.vincentdunn.com',
      mediaClassName: 'featured-media-vincent',
    },
  },
  {
    id: 'finmark',
    category: 'freelance',
    card: {
      poster: FinmarkPoster,
      alt: 'FinMark Partners homepage with its financial district skyline',
      title: 'FinMark Partners Website',
      description: 'Built a Next.js website for a design and marketing agency serving financial services. Created responsive case-study pages, interactive galleries, custom scroll animations, and a contact form with server-side email delivery.',
      eyebrow: 'Freelance / Agency website',
      tags: ['Next.js', 'TypeScript', 'Responsive design', 'Resend'],
      callToAction: 'View Site',
      callToActionLink: 'https://www.finmarkpartners.com/',
      mediaClassName: 'featured-media-finmark',
    },
  },
  {
    id: 'checkout',
    category: 'hobby',
    card: {
      sources: PROJECT_VIDEO_SOURCES.checkout.heavy,
      poster: CheckItOutPoster,
      alt: 'Check It Out project demo',
      title: 'CheckItOut: Computer Vision Powered Solution to Checkout',
      description: 'Built a physical checkout counter with an integrated scale, overhead camera, and processing unit for automatic detection and classification of grocery items. Developed a lightweight classifier and detector using MobileNetV2 with robust real-world accuracy.',
      eyebrow: 'Computer vision / Hardware prototype',
      tags: ['MobileNetV2', 'Hardware', 'Classification', 'Prototype'],
      callToAction: 'View Devpost',
      callToActionLink: 'https://devpost.com/software/check-it-out',
      mediaClassName: 'featured-media-checkitout',
    },
  },
];
const LIQUID_GLASS_ALPHA_STOPS = [
  0.02, 0.04, 0.05, 0.08, 0.09, 0.1, 0.11, 0.14, 0.16, 0.2,
  0.22, 0.24, 0.26, 0.28, 0.3, 0.32, 0.34, 0.36, 0.38, 0.4,
  0.42, 0.44, 0.48, 0.54, 0.56, 0.6, 0.62, 0.66, 0.7, 0.72,
  0.78,
];

function normalizeUiMode(value) {
  if (value === UI_LIGHT || value === UI_DARK) {
    return value;
  }
  return null;
}

function getBackgroundById(id) {
  const match = BACKGROUND_CONFIGS.find((background) => background.id === id);
  return match || BACKGROUND_CONFIGS[0];
}

function FadeInSection(props) {
  const [isVisible, setVisible] = React.useState(false);
  const domRef = React.useRef(null);

  React.useEffect(() => {
    if (isVisible) {
      return undefined;
    }

    const node = domRef.current;
    if (!node) {
      return undefined;
    }

    if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          instance.unobserve(entry.target);
          instance.disconnect();
        }
      });
    }, {
      threshold: PROJECT_REVEAL_THRESHOLD,
      rootMargin: PROJECT_REVEAL_ROOT_MARGIN,
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isVisible]);

  return (
    <div
      className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
      ref={domRef}
    >
      {props.children}
    </div>
  );
}

FadeInSection.propTypes = {
  children: PropTypes.node.isRequired,
};

function HeroHeadshot({ mobile }) {
  if (!USE_NEW_PICTURE) {
    return (
      <img
        className={mobile ? 'mobile-avatar avatar' : 'avatar'}
        src={FancyHeadshot}
        alt="Portrait of Henry Deutsch"
        draggable={false}
      />
    );
  }

  return (
    <div className={`avatar-editorial-composite ${mobile ? 'mobile-avatar avatar-editorial-composite-mobile' : ''}`}>
      <img
        src={HeadshotNew}
        alt="Portrait of Henry Deutsch"
        className="avatar avatar-editorial-person"
        draggable={false}
      />
    </div>
  );
}

HeroHeadshot.propTypes = {
  mobile: PropTypes.bool,
};

HeroHeadshot.defaultProps = {
  mobile: false,
};

function App() {
  const flyingMeRef = React.useRef(null);
  const flyingMePlaybackRateRef = React.useRef(1);
  const flyingMeRateFrameRef = React.useRef(0);
  const [heroVideoReadyIds, setHeroVideoReadyIds] = React.useState([]);
  const [featuredVideosCanPreload, setFeaturedVideosCanPreload] = React.useState(false);
  const [selectedProjectTypes, setSelectedProjectTypes] = React.useState(() => PROJECT_TYPES.map(({ id }) => id));

  const [themeId, setThemeId] = React.useState(() => {
    if (typeof window === 'undefined') {
      return DEFAULT_BACKGROUND_ID;
    }

    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return getBackgroundById(storedTheme || DEFAULT_BACKGROUND_ID).id;
  });
  const [uiModePreference, setUiModePreference] = React.useState(() => {
    if (typeof window === 'undefined') {
      return null;
    }
    return normalizeUiMode(window.localStorage.getItem(UI_MODE_STORAGE_KEY));
  });
  const [isThemeModalOpen, setIsThemeModalOpen] = React.useState(false);

  const selectedTheme = DEBUG_UI
    ? getBackgroundById(themeId)
    : getBackgroundById(DEFAULT_BACKGROUND_ID);
  const activeUiMode = DEBUG_UI ? (uiModePreference || selectedTheme.uiMode) : UI_LIGHT;
  const hexagon3dBackgroundEnabled = selectedTheme.canvasType === 'hexagon-3d';
  const creepyEyeBackgroundEnabled = selectedTheme.canvasType === 'creepy-eye';
  const birdsBackgroundEnabled = selectedTheme.canvasType === 'birds';
  const featuredVideoPreload = featuredVideosCanPreload ? 'auto' : 'none';
  const visibleProjects = FEATURED_PROJECTS.filter(({ category }) => selectedProjectTypes.includes(category));

  const toggleProjectType = (projectType) => {
    setSelectedProjectTypes((currentTypes) => {
      if (currentTypes.includes(projectType)) {
        return currentTypes.length > 1 ? currentTypes.filter((type) => type !== projectType) : currentTypes;
      }
      return [...currentTypes, projectType];
    });
  };

  const markHeroVideoReady = React.useCallback((videoId) => {
    setHeroVideoReadyIds((currentIds) => (
      currentIds.includes(videoId) ? currentIds : [...currentIds, videoId]
    ));
  }, []);

  React.useEffect(() => {
    if (heroVideoReadyIds.length >= HERO_VIDEO_IDS.length) {
      const timeoutId = window.setTimeout(() => {
        setFeaturedVideosCanPreload(true);
      }, HERO_VIDEO_PRIORITY_GRACE_MS);

      return () => {
        window.clearTimeout(timeoutId);
      };
    }

    return undefined;
  }, [heroVideoReadyIds.length]);

  React.useEffect(() => {
    if (typeof document === 'undefined') {
      return undefined;
    }

    const links = HERO_VIDEO_IDS.map((videoId) => {
      const mp4Source = PROJECT_VIDEO_SOURCES[videoId].lite.find((source) => source.type === VIDEO_TYPE_MP4);
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'video';
      link.href = mp4Source.src;
      link.type = mp4Source.type;
      link.fetchPriority = 'high';
      document.head.appendChild(link);
      return link;
    });

    return () => {
      links.forEach((link) => {
        link.remove();
      });
    };
  }, []);

  React.useEffect(() => {
    if (featuredVideosCanPreload || typeof window === 'undefined') {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setFeaturedVideosCanPreload(true);
    }, HERO_VIDEO_FALLBACK_TIMEOUT_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [featuredVideosCanPreload]);

  const easeFlyingMePlaybackRate = React.useCallback((targetRate) => {
    if (typeof window === 'undefined') {
      return;
    }

    const flyer = flyingMeRef.current;
    if (!flyer || typeof flyer.getAnimations !== 'function') {
      return;
    }

    if (flyingMeRateFrameRef.current) {
      window.cancelAnimationFrame(flyingMeRateFrameRef.current);
    }

    const animations = flyer.getAnimations({ subtree: true });
    const startRate = flyingMePlaybackRateRef.current;
    const startTime = window.performance.now();

    const setRate = (rate) => {
      flyingMePlaybackRateRef.current = rate;
      animations.forEach((animation) => {
        animation.updatePlaybackRate(rate);
      });
    };

    const updateRate = (time) => {
      const progress = Math.min(1, (time - startTime) / HERO_FLYING_ME_RATE_EASE_MS);
      const easedProgress = progress * progress * (3 - (2 * progress));
      const nextRate = startRate + ((targetRate - startRate) * easedProgress);
      setRate(nextRate);

      if (progress < 1) {
        flyingMeRateFrameRef.current = window.requestAnimationFrame(updateRate);
        return;
      }

      flyingMeRateFrameRef.current = 0;
      setRate(targetRate);
    };

    flyingMeRateFrameRef.current = window.requestAnimationFrame(updateRate);
  }, []);

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };
    let hoverPollTimeoutId = 0;
    let isFlyingMeHovered = false;
    const heroVideoCards = Array.from(document.querySelectorAll('.hero-video-card'));

    const containsPoint = (element) => {
      if (!element) {
        return false;
      }

      const rect = element.getBoundingClientRect();
      return (
        pointer.x >= rect.left
        && pointer.x <= rect.right
        && pointer.y >= rect.top
        && pointer.y <= rect.bottom
      );
    };

    const setFlyingMeHovered = (nextIsHovered) => {
      if (nextIsHovered === isFlyingMeHovered) {
        return;
      }

      isFlyingMeHovered = nextIsHovered;
      const flyer = flyingMeRef.current;
      if (flyer) {
        flyer.classList.toggle('is-pointer-hovered', nextIsHovered);
      }
      easeFlyingMePlaybackRate(nextIsHovered ? 0 : 1);
    };

    const updateAnimatedHoverTargets = () => {
      const flyer = flyingMeRef.current;
      const photo = flyer?.querySelector('.hero-flying-me-photo');
      const callout = flyer?.querySelector('.hero-flying-me-callout');
      const nextIsFlyingMeHovered = pointer.active && (
        containsPoint(flyer)
        || containsPoint(photo)
        || containsPoint(callout)
      );

      setFlyingMeHovered(nextIsFlyingMeHovered);

      heroVideoCards.forEach((card) => {
        card.classList.toggle('is-pointer-hovered', pointer.active && containsPoint(card));
      });
    };

    const runHoverLoop = () => {
      updateAnimatedHoverTargets();
      hoverPollTimeoutId = window.setTimeout(runHoverLoop, HERO_HOVER_TARGET_POLL_MS);
    };

    const startHoverLoop = () => {
      if (!hoverPollTimeoutId) {
        hoverPollTimeoutId = window.setTimeout(runHoverLoop, HERO_HOVER_TARGET_POLL_MS);
      }
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      startHoverLoop();
    };

    const onPointerOut = (event) => {
      if (event.relatedTarget) {
        return;
      }

      pointer.active = false;
      updateAnimatedHoverTargets();
      if (hoverPollTimeoutId) {
        window.clearTimeout(hoverPollTimeoutId);
        hoverPollTimeoutId = 0;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerout', onPointerOut);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerout', onPointerOut);
      if (hoverPollTimeoutId) {
        window.clearTimeout(hoverPollTimeoutId);
      }
      setFlyingMeHovered(false);
      heroVideoCards.forEach((card) => {
        card.classList.remove('is-pointer-hovered');
      });
    };
  }, [easeFlyingMePlaybackRate]);

  React.useEffect(() => {
    const opacity = Math.max(0, Math.min(1, liquid_glass_opacity));
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--liquid-glass-opacity', String(opacity));
    document.documentElement.classList.toggle('liquid-glass-opacity-zero', opacity <= 0.001);
    LIQUID_GLASS_ALPHA_STOPS.forEach((baseValue) => {
      const key = `--liquid-glass-alpha-${String(Math.round(baseValue * 100)).padStart(2, '0')}`;
      rootStyle.setProperty(key, String(Number((baseValue * opacity).toFixed(4))));
    });
  }, []);

  React.useEffect(() => {
    const themeClassNames = BACKGROUND_CONFIGS.map((theme) => `theme-${theme.id}`);
    const bodyThemeClass = `theme-${selectedTheme.id}`;
    const bodyUiClass = `ui-${activeUiMode}`;

    document.body.classList.remove(...themeClassNames, 'ui-light', 'ui-dark');
    document.body.classList.add(bodyThemeClass, bodyUiClass);
    if (DEBUG_UI) {
      window.localStorage.setItem(THEME_STORAGE_KEY, selectedTheme.id);
      if (uiModePreference) {
        window.localStorage.setItem(UI_MODE_STORAGE_KEY, uiModePreference);
      } else {
        window.localStorage.removeItem(UI_MODE_STORAGE_KEY);
      }
    } else {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
      window.localStorage.removeItem(UI_MODE_STORAGE_KEY);
    }

    return () => {
      document.body.classList.remove(bodyThemeClass, bodyUiClass);
    };
  }, [activeUiMode, selectedTheme.id, uiModePreference]);

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const rootStyle = document.documentElement.style;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;

    const updateFlyerDrop = () => {
      frameId = 0;

      if (motionQuery.matches) {
        rootStyle.setProperty('--hero-flyer-scroll-drop', '0px');
        return;
      }

      const dropProgress = Math.max(0, Math.min(1, (window.scrollY - 24) / 220));
      const dropPx = dropProgress * 56;
      rootStyle.setProperty('--hero-flyer-scroll-drop', `${dropPx.toFixed(2)}px`);
    };

    const requestFlyerDropUpdate = () => {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(updateFlyerDrop);
    };

    updateFlyerDrop();
    window.addEventListener('scroll', requestFlyerDropUpdate, { passive: true });
    window.addEventListener('resize', requestFlyerDropUpdate);
    motionQuery.addEventListener('change', requestFlyerDropUpdate);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener('scroll', requestFlyerDropUpdate);
      window.removeEventListener('resize', requestFlyerDropUpdate);
      motionQuery.removeEventListener('change', requestFlyerDropUpdate);
      rootStyle.removeProperty('--hero-flyer-scroll-drop');
    };
  }, []);

  React.useEffect(() => {
    if (!isThemeModalOpen) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsThemeModalOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isThemeModalOpen]);

  React.useEffect(() => () => {
    if (flyingMeRateFrameRef.current) {
      window.cancelAnimationFrame(flyingMeRateFrameRef.current);
    }
  }, []);

  return (
    <div className={`app-shell theme-${selectedTheme.id} ui-${activeUiMode} ${ME_ANIMATION_CLASS} ${MENU_BAR_STAYS_AT_TOP ? 'menu-bar-fixed' : ''}`}>
      {creepyEyeBackgroundEnabled ? <CreepyEyeBackground opacity={selectedTheme.canvasOpacity} /> : null}
      {hexagon3dBackgroundEnabled ? <Hexagon3dBackground opacity={selectedTheme.canvasOpacity} uiMode={activeUiMode} /> : null}
      {birdsBackgroundEnabled ? <BirdsBackground opacity={selectedTheme.canvasOpacity} /> : null}

      <div className="topnav" id="myTopnav">
        <a href="#home" className="name" onClick={smoothScroll}>Henry Magnus Deutsch</a>

        <div className="horizontal-tabs">
          <a href="#featured" onClick={smoothScroll}>Featured Projects</a>
          <a href="#testimonials" onClick={smoothScroll}>Testimonials</a>
          <a href="#contact" onClick={smoothScroll}>Contact</a>
        </div>

        {DEBUG_UI ? (
          <>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setIsThemeModalOpen(true)}
              aria-label="Open theme selector"
              title={`Theme: ${selectedTheme.label}`}
            >
              <svg
                className="theme-toggle-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3.9" />
                <path d="M12 2.6v2.2M12 19.2v2.2M4.8 4.8l1.6 1.6M17.6 17.6l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.8 19.2l1.6-1.6M17.6 6.4l1.6-1.6" />
              </svg>
              <span className="toggle-label">Theme: {selectedTheme.label}</span>
            </button>

            <button
              type="button"
              className="theme-toggle ui-mode-toggle"
              onClick={() => setUiModePreference(activeUiMode === UI_DARK ? UI_LIGHT : UI_DARK)}
              aria-label="Toggle UI mode between light and dark"
              title="Toggle light or dark UI mode"
            >
              <svg
                className="theme-toggle-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.4A8.4 8.4 0 1111.6 3a6.7 6.7 0 009.4 9.4z" />
              </svg>
              <span className="toggle-label">UI: {activeUiMode}</span>
            </button>
          </>
        ) : null}

        <button type="button" className="icon" onClick={toggle} aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className="content">
        <div className="header-container" id="home">
          <div className="hero-video-collage" aria-label="Project highlights">
            <a
              className="hero-video-card hero-video-card-chess"
              href={HERO_PROJECT_LINKS.chess}
              target="_blank"
              rel="noreferrer"
              aria-label="Open ChessHelper project"
            >
              <div className="hero-video-frame">
                <video autoPlay loop muted playsInline preload="auto" poster={ChessHelperPoster} aria-hidden="true" onLoadedMetadata={() => markHeroVideoReady('chess')} onLoadedData={() => markHeroVideoReady('chess')} onCanPlayThrough={() => markHeroVideoReady('chess')}>
                  {PROJECT_VIDEO_SOURCES.chess.lite.map((source) => (
                    <source key={source.src} src={source.src} type={source.type} />
                  ))}
                </video>
              </div>
            </a>
            <a
              className="hero-video-card hero-video-card-intention"
              href={HERO_PROJECT_LINKS.intention}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Intention Setter usage dashboard"
            >
              <div className="hero-video-frame">
                <video autoPlay loop muted playsInline preload="auto" poster={IntentionSetterPoster} aria-hidden="true" onLoadedMetadata={() => markHeroVideoReady('intention')} onLoadedData={() => markHeroVideoReady('intention')} onCanPlayThrough={() => markHeroVideoReady('intention')}>
                  {PROJECT_VIDEO_SOURCES.intention.lite.map((source) => (
                    <source key={source.src} src={source.src} type={source.type} />
                  ))}
                </video>
              </div>
              <p className="hero-video-caption">See my actual doxxed social media use<br />(tell me to get back to work: 914 272 5561)</p>
            </a>
            <a
              className="hero-video-card hero-video-card-vincent"
              href={HERO_PROJECT_LINKS.vincent}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Vincent Dunn website"
            >
              <div className="hero-video-frame">
                <video autoPlay loop muted playsInline preload="auto" poster={VincentPoster} aria-hidden="true" onLoadedMetadata={() => markHeroVideoReady('vincent')} onLoadedData={() => markHeroVideoReady('vincent')} onCanPlayThrough={() => markHeroVideoReady('vincent')}>
                  {PROJECT_VIDEO_SOURCES.vincent.lite.map((source) => (
                    <source key={source.src} src={source.src} type={source.type} />
                  ))}
                </video>
              </div>
              <p className="hero-video-caption">Freelance: New site increased client book sales 3x</p>
            </a>
            <a
              className="hero-video-card hero-video-card-checkout"
              href={HERO_PROJECT_LINKS.checkout}
              target="_blank"
              rel="noreferrer"
              aria-label="Open CheckItOut Devpost project"
            >
              <div className="hero-video-frame">
                <video autoPlay loop muted playsInline preload="auto" poster={CheckItOutPoster} aria-hidden="true" onLoadedMetadata={() => markHeroVideoReady('checkout')} onLoadedData={() => markHeroVideoReady('checkout')} onCanPlayThrough={() => markHeroVideoReady('checkout')}>
                  {PROJECT_VIDEO_SOURCES.checkout.lite.map((source) => (
                    <source key={source.src} src={source.src} type={source.type} />
                  ))}
                </video>
              </div>
              <p className="hero-video-caption">Won 3rd / 43 teams at HopHacks Hackathon</p>
            </a>
          </div>

          <div className="hero-section-break-flyer" aria-hidden="true">
            <div
              ref={flyingMeRef}
              className="hero-flying-me"
            >
              <div className="hero-flying-me-photo-wrap">
                <img
                  className="hero-flying-me-photo"
                  src={HeadshotFlyerLite}
                  alt=""
                  draggable={false}
                />
              </div>
              <div className="hero-flying-me-callout">
                <span>Me</span>
                <svg viewBox="0 0 92 34" focusable="false">
                  <path d="M88 16C70 4 45 4 18 16" />
                  <path d="M18 16l14-10" />
                  <path d="M18 16l14 11" />
                </svg>
              </div>
            </div>
          </div>

          <div className="header">
            <div className="header-text fade-up">
              <p className="subhead-small">Full Stack Developer</p>
              <div className="hero-title-row">
                <p className="subhead-rainbow">Hi, I&apos;m Henry</p>
              </div>
              <p className={`subhead-big ${ABOVE_FOLD_TEXT_SHIMMERS ? 'above-fold-text-shimmer' : ''}`}>
                Software Engineer with experience shipping large-scale, revenue-driving systems. {/* jhu-span */}
              </p>
              <p className={`hero-meta ${ABOVE_FOLD_TEXT_SHIMMERS ? 'above-fold-text-shimmer' : ''}`}>Open to full time software engineering roles.</p>

              <div className="resume-contact">
                <a
                  className="subhead-resume"
                  href={Resume}
                  download="Henry-Deutsch-Resume.pdf"
                  onClick={() => window.open(Resume, '_blank', 'noopener,noreferrer')}
                >
                  See Resume
                </a>
                <a className="subhead-contact" href="#contact" onClick={smoothScroll}>Get In Touch</a>
              </div>

              <div className="hero-company-strip" aria-label="Companies and teams Henry has worked at">
                <span className="hero-company-label">Worked at</span>
                <span className="hero-company-divider hero-company-divider-label" aria-hidden="true">|</span>
                {WORKED_AT_LINKS.map((company, index) => (
                  <React.Fragment key={company.href}>
                    {index > 0 && (
                      <span className="hero-company-divider" aria-hidden="true">|</span>
                    )}
                    <a
                      className="hero-company-name hero-company-link"
                      href={company.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${company.name}`}
                    >
                      {company.name}
                    </a>
                  </React.Fragment>
                ))}
              </div>

            </div>
          </div>
        </div>

        <div className="projects section" id="featured">
          <h2>Featured Projects</h2>
          <p className="projects-intro">
            A mix of freelance websites and apps I build for myself.
          </p>
          <div className="project-filters" role="group" aria-label="Project types">
            {PROJECT_TYPES.map(({ id, label }) => {
              const isSelected = selectedProjectTypes.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  className="project-filter"
                  aria-pressed={isSelected}
                  disabled={isSelected && selectedProjectTypes.length === 1}
                  onClick={() => toggleProjectType(id)}
                >
                  <svg className="project-filter-check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d="m3 8 3 3 7-7" />
                  </svg>
                  {label}
                </button>
              );
            })}
          </div>
          <div className="project-list">
            {visibleProjects.map(({ id, card }) => (
              <FadeInSection key={id}>
                <FeaturedProject {...card} preload={featuredVideoPreload} />
              </FadeInSection>
            ))}
          </div>
        </div>

        <div className="testimonials section" id="testimonials">
          <h2>Testimonials</h2>
          <TestimonialSwiper />
        </div>

        <div className="contact section" id="contact">
          <ContactForm />
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} Henry Magnus Deutsch
        </div>
      </div>

      {DEBUG_UI && isThemeModalOpen ? (
        <div
          className="theme-modal-overlay"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsThemeModalOpen(false);
            }
          }}
        >
          <div className="theme-modal" role="dialog" aria-modal="true" aria-label="Theme selector">
            <div className="theme-modal-title">Select Theme</div>
            <div className="theme-modal-list">
              {BACKGROUND_CONFIGS.map((background) => (
                <button
                  type="button"
                  key={background.id}
                  className={`theme-option ${background.id === selectedTheme.id ? 'active' : ''}`}
                  onClick={() => {
                    setThemeId(background.id);
                    setUiModePreference(null);
                    setIsThemeModalOpen(false);
                  }}
                >
                  <span>{background.label}</span>
                  <span className="theme-option-mode">{background.uiMode}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
