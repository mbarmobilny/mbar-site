import { ImageWithFallback } from "./ui/ImageWithFallback";
import { motion } from "motion/react";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { getTranslation } from "../utils/translations";
import { useLanguage } from "../context/LanguageContext";
import { Container } from "./Container";
import { SectionHeader } from "./SectionHeader";
import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";
import { createPortal } from "react-dom";
import { Play } from "lucide-react";

type GalleryImageCategory = "cocktails" | "setup" | "events";
type GalleryFilter = "all" | GalleryImageCategory | "video";

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  category: GalleryImageCategory;
}

interface GalleryVideo {
  videoId: string;
  title: string;
  category: "video";
}

type GalleryItem =
  | { kind: "image"; data: GalleryImage }
  | { kind: "video"; data: GalleryVideo };

const VIDEO_MODAL_MAX_WIDTH = 460;
const VIDEO_MODAL_MIN_WIDTH = 320;
const VIDEO_MODAL_VIEWPORT_WIDTH_RATIO = 0.92;
const VIDEO_MODAL_VIEWPORT_HEIGHT_RATIO = 0.9;
const VIDEO_SWIPE_THRESHOLD = 50;
const VIDEO_SWIPE_DIRECTION_RATIO = 1.4;

// Cocktails
import imgCocktailsPornStar from "../assets/gallery-cocktails-porn-star-martini.jpg";
import imgCocktailsAviation from "../assets/gallery-cocktails-aviation.jpg";
import imgCocktailsCloverClub from "../assets/gallery-cocktails-clover-club.jpg";
import imgCocktailsSiesta from "../assets/gallery-cocktails-siesta.jpg";
import imgCocktailsYennefer from "../assets/gallery-cocktails-yennefer.jpg";
import imgCocktailsWhiskeySour from "../assets/gallery-cocktails-whiskey-sour.jpg";
import imgCocktailsAperol from "../assets/gallery-cocktails-aperol-spritz.jpg";
import imgCocktailsAmarettoSour from "../assets/gallery-cocktails-amaretto-sour.jpg";
import imgCocktailsPassionFruitMojito from "../assets/gallery-cocktails-passion-fruit-mojito.jpg";
import imgCocktailsNegroni from "../assets/gallery-cocktails-negroni.jpg";
import imgCocktailsGinTonic from "../assets/gallery-cocktails-gin-tonic.jpg";
import imgCocktailsGringo from "../assets/gallery-cocktails-gringo.jpg";
import imgCocktailsMargarita from "../assets/gallery-cocktails-margarita.jpg";
import imgCocktailsKairo from "../assets/gallery-cocktails-kairo.jpg";
import imgCocktailsSolFuego from "../assets/gallery-cocktails-sol-fuego.jpg";
import imgCocktailsRivaSpritz from "../assets/gallery-cocktails-riva-spritz.jpg";
import imgCocktailsNewYorkSour from "../assets/gallery-cocktails-new-york-sour.jpg";
import imgCocktailsBeesKnees from "../assets/gallery-cocktails-bees-knees.jpg";
import imgCocktailsBramble from "../assets/gallery-cocktails-bramble.jpg";
import imgCocktailsSafariCo2 from "../assets/gallery-cocktails-safari-co2.jpg";
import imgCocktailsStrawberry from "../assets/gallery-cocktails-strawberry.jpg";
import imgCocktailsDaiquiri from "../assets/gallery-cocktails-daiquiri.jpg";
import imgCocktailsShots from "../assets/gallery-cocktails-shots.jpg";
import imgCocktailsNonAlcoholic from "../assets/gallery-cocktails-non-alcoholic.jpg";

// Bar setup
import imgBar4 from "../assets/gallery-bar-setup-4.webp";
import imgBar7 from "../assets/gallery-bar-setup-7.webp";
import imgBar8 from "../assets/gallery-bar-setup-8.webp";
import imgBar9 from "../assets/gallery-bar-setup-9.webp";
import imgBar10 from "../assets/gallery-bar-setup-10.webp";
import imgBar11 from "../assets/gallery-bar-setup-11.webp";
import imgBar12 from "../assets/gallery-bar-setup-12.webp";
import imgBar14 from "../assets/gallery-bar-setup-14.webp";
import imgBar16 from "../assets/gallery-bar-setup-16.webp";
import imgBar17 from "../assets/gallery-bar-setup-17.webp";
import imgBar18 from "../assets/gallery-bar-setup-18.webp";

// Events
import imgEventsGringo from "../assets/gallery-events-gringo.webp";
import imgEventsNegroni from "../assets/gallery-events-negroni.webp";
import imgEventsPornstar from "../assets/gallery-events-pornstar.webp";
import imgEventsWhiskeysour from "../assets/gallery-events-whiskeysour.webp";
import imgEventsImg1 from "../assets/gallery-events-img1.webp";
import imgEventsImg2 from "../assets/gallery-events-img2.webp";
import imgEventsImg5 from "../assets/gallery-events-img5.webp";
import imgEventsImg6 from "../assets/gallery-events-img6.webp";
import imgEventsImg7 from "../assets/gallery-events-img7.webp";
import imgEventsImg8 from "../assets/gallery-events-img8.webp";
import imgEventsImg9 from "../assets/gallery-events-img9.webp";
import imgEventsImg10 from "../assets/gallery-events-img10.webp";
import imgEventsBartender from "../assets/gallery-events-bartender.webp";
import imgEventsCocktailsLineup from "../assets/gallery-events-cocktails-lineup.webp";
import imgEventsCocktailsTrio from "../assets/gallery-events-cocktails-trio.webp";

const galleryImages: GalleryImage[] = [
  // Cocktails — full menu pages (name and ingredients are in the picture), menu order
  {
    src: imgCocktailsPornStar,
    alt: "Porn Star Martini",
    title: "Porn Star Martini",
    category: "cocktails",
  },
  {
    src: imgCocktailsAviation,
    alt: "Aviation",
    title: "Aviation",
    category: "cocktails",
  },
  {
    src: imgCocktailsCloverClub,
    alt: "Clover Club",
    title: "Clover Club",
    category: "cocktails",
  },
  {
    src: imgCocktailsSiesta,
    alt: "Siesta",
    title: "Siesta",
    category: "cocktails",
  },
  {
    src: imgCocktailsYennefer,
    alt: "Yennefer",
    title: "Yennefer",
    category: "cocktails",
  },
  {
    src: imgCocktailsWhiskeySour,
    alt: "Whiskey Sour",
    title: "Whiskey Sour",
    category: "cocktails",
  },
  {
    src: imgCocktailsAperol,
    alt: "Aperol Spritz",
    title: "Aperol Spritz",
    category: "cocktails",
  },
  {
    src: imgCocktailsAmarettoSour,
    alt: "Amaretto Sour",
    title: "Amaretto Sour",
    category: "cocktails",
  },
  {
    src: imgCocktailsPassionFruitMojito,
    alt: "Mojito z marakują",
    title: "Mojito z marakują",
    category: "cocktails",
  },
  {
    src: imgCocktailsNegroni,
    alt: "Negroni",
    title: "Negroni",
    category: "cocktails",
  },
  {
    src: imgCocktailsGinTonic,
    alt: "Gin & Tonic",
    title: "Gin & Tonic",
    category: "cocktails",
  },
  {
    src: imgCocktailsGringo,
    alt: "Gringo",
    title: "Gringo",
    category: "cocktails",
  },
  {
    src: imgCocktailsMargarita,
    alt: "Margarita",
    title: "Margarita",
    category: "cocktails",
  },
  {
    src: imgCocktailsKairo,
    alt: "Kairo",
    title: "Kairo",
    category: "cocktails",
  },
  {
    src: imgCocktailsSolFuego,
    alt: "Sol Fuego",
    title: "Sol Fuego",
    category: "cocktails",
  },
  {
    src: imgCocktailsRivaSpritz,
    alt: "Riva Spritz",
    title: "Riva Spritz",
    category: "cocktails",
  },
  {
    src: imgCocktailsNewYorkSour,
    alt: "New York Sour",
    title: "New York Sour",
    category: "cocktails",
  },
  {
    src: imgCocktailsBeesKnees,
    alt: "Bee's Knees",
    title: "Bee's Knees",
    category: "cocktails",
  },
  {
    src: imgCocktailsBramble,
    alt: "Bramble",
    title: "Bramble",
    category: "cocktails",
  },
  {
    src: imgCocktailsSafariCo2,
    alt: "Safari CO.2",
    title: "Safari CO.2",
    category: "cocktails",
  },
  {
    src: imgCocktailsStrawberry,
    alt: "Strawberry",
    title: "Strawberry",
    category: "cocktails",
  },
  {
    src: imgCocktailsDaiquiri,
    alt: "Daiquiri",
    title: "Daiquiri",
    category: "cocktails",
  },
  {
    src: imgCocktailsShots,
    alt: "Szoty",
    title: "Szoty",
    category: "cocktails",
  },
  {
    src: imgCocktailsNonAlcoholic,
    alt: "Koktajle bezalkoholowe",
    title: "Koktajle bezalkoholowe",
    category: "cocktails",
  },
  // Bar setup — the bar itself, no people (photos with people go to Events)
  { src: imgBar4, alt: "Bar setup", title: "Bar Setup 4", category: "setup" },
  {
    src: imgBar17,
    alt: "Butelki z autorskimi syropami na półce baru mBar",
    title: "Bar Setup 17",
    category: "setup",
  },
  {
    src: imgBar7,
    alt: "Mobilny bar mBar w pałacowej sali",
    title: "Bar Setup 7",
    category: "setup",
  },
  {
    src: imgBar18,
    alt: "Kieliszki coupe na bambusowej półce baru mBar",
    title: "Bar Setup 18",
    category: "setup",
  },
  {
    src: imgBar8,
    alt: "Bar mBar z widokiem na ogród",
    title: "Bar Setup 8",
    category: "setup",
  },
  {
    src: imgBar9,
    alt: "Mobilny bar mBar w sali z cegłą i drewnianymi belkami",
    title: "Bar Setup 9",
    category: "setup",
  },
  {
    src: imgBar10,
    alt: "Bar mBar na tle ceglanej ściany z lampkami",
    title: "Bar Setup 10",
    category: "setup",
  },
  {
    src: imgBar11,
    alt: "Półki barowe mBar z alkoholami przy oknie",
    title: "Bar Setup 11",
    category: "setup",
  },
  {
    src: imgBar12,
    alt: "Kosz pomarańczy i gipsówka na barze mBar",
    title: "Bar Setup 12",
    category: "setup",
  },
  {
    src: imgBar14,
    alt: "Shakery i karta koktajli na barze mBar",
    title: "Bar Setup 14",
    category: "setup",
  },
  {
    src: imgBar16,
    alt: "Koktajle mBar z pianką i gipsówką",
    title: "Bar Setup 16",
    category: "setup",
  },

  // Events
  { src: imgEventsImg1, alt: "Event", title: "Event 1", category: "events" },
  { src: imgEventsImg5, alt: "Event", title: "Event 5", category: "events" },
  {
    src: imgEventsNegroni,
    alt: "Event - Negroni",
    title: "Event - Negroni",
    category: "events",
  },
  {
    src: imgEventsPornstar,
    alt: "Event - Porn Star Martini",
    title: "Event - Porn Star Martini",
    category: "events",
  },
  { src: imgEventsImg2, alt: "Event", title: "Event 2", category: "events" },
  {
    src: imgEventsWhiskeysour,
    alt: "Event - Whiskey Sour",
    title: "Event - Whiskey Sour",
    category: "events",
  },
  {
    src: imgEventsGringo,
    alt: "Event - Gringo",
    title: "Event - Gringo",
    category: "events",
  },
  {
    src: imgEventsBartender,
    alt: "Barman mBar przelewa koktajl przez sitko",
    title: "Event - Bartender",
    category: "events",
  },
  {
    src: imgEventsImg6,
    alt: "Barman mBar przygotowuje koktajle",
    title: "Event 6",
    category: "events",
  },
  {
    src: imgEventsCocktailsLineup,
    alt: "Pięć koktajli mBar na podświetlanym barze",
    title: "Event - Cocktail lineup",
    category: "events",
  },
  {
    src: imgEventsImg7,
    alt: "Barman mBar za barem — zdjęcie czarno-białe",
    title: "Event 7",
    category: "events",
  },
  {
    src: imgEventsImg8,
    alt: "Barman mBar przelewa koktajl z shakera",
    title: "Event 8",
    category: "events",
  },
  {
    src: imgEventsCocktailsTrio,
    alt: "Trzy koktajle mBar na barze",
    title: "Event - Cocktail trio",
    category: "events",
  },
  {
    src: imgEventsImg9,
    alt: "Barman mBar z shakerem",
    title: "Event 9",
    category: "events",
  },
  {
    src: imgEventsImg10,
    alt: "Barman mBar przy półkach barowych — zdjęcie czarno-białe",
    title: "Event 10",
    category: "events",
  },
];

/** YouTube videos — Shorts from youtube.com/shorts/VIDEO_ID */
const galleryVideos: GalleryVideo[] = [
  { videoId: "ok2Hfs_9iLo", title: "mBar", category: "video" },
  { videoId: "JiZelc-oUbQ", title: "mBar", category: "video" },
  { videoId: "FulN15i4_pA", title: "mBar", category: "video" },
  { videoId: "5SQ31Ku2r14", title: "mBar", category: "video" },
  { videoId: "D1teIypXpCI", title: "mBar", category: "video" },
  { videoId: "D1c9e-uk23M", title: "mBar", category: "video" },
  { videoId: "E0ijRB4CL0k", title: "mBar", category: "video" },
  { videoId: "47InWch2VlY", title: "mBar", category: "video" },
  { videoId: "eA4DjexNxrE", title: "mBar", category: "video" },
  { videoId: "r5pGpaotRX4", title: "mBar", category: "video" },
  { videoId: "CM3xiZH1RqI", title: "mBar", category: "video" },
];

function getYoutubeThumbnail(videoId: string) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

function getYoutubeThumbnailSources(videoId: string) {
  return [
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hq720.jpg`,
    getYoutubeThumbnail(videoId),
  ];
}

function getYoutubeEmbedUrl(videoId: string) {
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`;
}

function getVideoModalWidth(viewportWidth: number, viewportHeight: number) {
  const widthByViewport = viewportWidth * VIDEO_MODAL_VIEWPORT_WIDTH_RATIO;
  const widthByHeight =
    viewportHeight * VIDEO_MODAL_VIEWPORT_HEIGHT_RATIO * (9 / 16);

  return Math.max(
    Math.min(VIDEO_MODAL_MIN_WIDTH, widthByViewport),
    Math.min(VIDEO_MODAL_MAX_WIDTH, widthByViewport, widthByHeight)
  );
}

function getExpandRowIndices(count: number, cols: number): number[] {
  const remainder = count % cols;
  const emptyCount = remainder === 0 ? 0 : cols - remainder;
  if (emptyCount === 0) return [];

  const lastFullRowStart = Math.floor(count / cols) * cols;
  return Array.from(
    { length: emptyCount },
    (_, i) => lastFullRowStart - emptyCount + i
  );
}

function VideoThumbnail({
  videoId,
  title,
  className,
}: {
  videoId: string;
  title: string;
  className?: string;
}) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const sources = useMemo(() => getYoutubeThumbnailSources(videoId), [videoId]);

  return (
    <img
      src={sources[sourceIndex]}
      alt={title}
      className={className}
      loading="lazy"
      onError={() => {
        setSourceIndex((currentIndex) =>
          currentIndex < sources.length - 1 ? currentIndex + 1 : currentIndex
        );
      }}
    />
  );
}

export function Gallery() {
  const { language } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<GalleryFilter>("all");
  const [videoOpenId, setVideoOpenId] = useState<string | null>(null);
  const [videoModalWidth, setVideoModalWidth] = useState(() =>
    typeof window === "undefined"
      ? VIDEO_MODAL_MIN_WIDTH
      : getVideoModalWidth(window.innerWidth, window.innerHeight)
  );
  const videoSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const suppressBackdropCloseRef = useRef(false);
  const lightboxRef = useRef<SimpleLightbox | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const filters = useMemo(
    () => [
      { id: "all" as const, name: getTranslation(language, "allCategories") },
      {
        id: "cocktails" as const,
        name: getTranslation(language, "galleryCocktails"),
      },
      {
        id: "setup" as const,
        name: getTranslation(language, "galleryBarSetup"),
      },
      {
        id: "events" as const,
        name: getTranslation(language, "galleryEvents"),
      },
      ...(galleryVideos.length > 0
        ? [
            {
              id: "video" as const,
              name: getTranslation(language, "galleryVideo"),
            },
          ]
        : []),
    ],
    [language]
  );

  const filteredImages = useMemo(() => {
    if (selectedFilter === "video") return [];
    if (selectedFilter === "all") {
      // Real events first, then the bar; the cocktail menu closes the photos.
      return (["events", "setup", "cocktails"] as const).flatMap((category) =>
        galleryImages.filter((image) => image.category === category)
      );
    }
    return galleryImages.filter((image) => image.category === selectedFilter);
  }, [selectedFilter]);

  // "All" shows videos after the photos; "video" shows them alone.
  const filteredVideos = useMemo(() => {
    if (selectedFilter === "video" || selectedFilter === "all") {
      return galleryVideos;
    }
    return [];
  }, [selectedFilter]);

  // Menu pages are portrait and need more air, so they get a grid of their own.
  const sections = useMemo(() => {
    const toItem = (data: GalleryImage): GalleryItem => ({
      kind: "image",
      data,
    });
    const isMenu = (image: GalleryImage) => image.category === "cocktails";
    const all: { id: "photos" | "menu" | "videos"; items: GalleryItem[] }[] = [
      {
        id: "photos",
        items: filteredImages.filter((image) => !isMenu(image)).map(toItem),
      },
      { id: "menu", items: filteredImages.filter(isMenu).map(toItem) },
      {
        id: "videos",
        items: filteredVideos.map((data) => ({ kind: "video", data })),
      },
    ];
    return all.filter((section) => section.items.length > 0);
  }, [filteredImages, filteredVideos]);

  const activeVideo = useMemo(
    () =>
      videoOpenId
        ? (galleryVideos.find((video) => video.videoId === videoOpenId) ?? null)
        : null,
    [videoOpenId]
  );
  const activeVideoIndex = useMemo(
    () =>
      activeVideo
        ? filteredVideos.findIndex((v) => v.videoId === activeVideo.videoId)
        : -1,
    [activeVideo, filteredVideos]
  );
  const hasVideoNavigation = filteredVideos.length > 1;
  const openPrevVideo = useCallback(() => {
    if (!hasVideoNavigation || activeVideoIndex < 0) return;
    const prevIndex =
      (activeVideoIndex - 1 + filteredVideos.length) % filteredVideos.length;
    setVideoOpenId(filteredVideos[prevIndex].videoId);
  }, [activeVideoIndex, filteredVideos, hasVideoNavigation]);
  const openNextVideo = useCallback(() => {
    if (!hasVideoNavigation || activeVideoIndex < 0) return;
    const nextIndex = (activeVideoIndex + 1) % filteredVideos.length;
    setVideoOpenId(filteredVideos[nextIndex].videoId);
  }, [activeVideoIndex, filteredVideos, hasVideoNavigation]);
  const handleVideoSwipeStart = useCallback(
    (touchX: number, touchY: number) => {
      if (!hasVideoNavigation) return;
      videoSwipeStartRef.current = { x: touchX, y: touchY };
    },
    [hasVideoNavigation]
  );
  const handleVideoSwipeEnd = useCallback(
    (touchX: number, touchY: number) => {
      if (!hasVideoNavigation || !videoSwipeStartRef.current) return;

      const dx = touchX - videoSwipeStartRef.current.x;
      const dy = touchY - videoSwipeStartRef.current.y;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (
        absDx >= VIDEO_SWIPE_THRESHOLD &&
        absDx > absDy * VIDEO_SWIPE_DIRECTION_RATIO
      ) {
        suppressBackdropCloseRef.current = true;
        if (dx > 0) openPrevVideo();
        else openNextVideo();
      }

      videoSwipeStartRef.current = null;
    },
    [hasVideoNavigation, openNextVideo, openPrevVideo]
  );

  useEffect(() => {
    if (!activeVideo) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVideoOpenId(null);
        return;
      }
      if (e.key === "ArrowLeft") {
        openPrevVideo();
      }
      if (e.key === "ArrowRight") {
        openNextVideo();
      }
    };

    document.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.removeEventListener("keydown", onEscape);
    };
  }, [activeVideo, openNextVideo, openPrevVideo]);

  useEffect(() => {
    if (!activeVideo) return;

    const updateModalWidth = () => {
      setVideoModalWidth(
        getVideoModalWidth(window.innerWidth, window.innerHeight)
      );
    };

    updateModalWidth();
    window.addEventListener("resize", updateModalWidth);
    return () => window.removeEventListener("resize", updateModalWidth);
  }, [activeVideo]);

  useEffect(() => {
    const links =
      galleryRef.current?.querySelectorAll<HTMLAnchorElement>(
        ".gallery-lightbox"
      ) ?? null;

    lightboxRef.current?.destroy();
    lightboxRef.current = null;

    if (!links?.length) return;

    lightboxRef.current = new SimpleLightbox(links, {
      overlayOpacity: 0.95,
      animationSpeed: 250,
      widthRatio: 0.9,
      heightRatio: 0.9,
      disableScroll: true,
      scrollZoom: false,
    });

    return () => {
      lightboxRef.current?.destroy();
      lightboxRef.current = null;
    };
  }, [filteredImages]);

  return (
    <div className="min-h-screen bg-[#faf9f7] pt-16 pb-20">
      <Container>
        {/* Header Section */}
        <SectionHeader
          as="h1"
          label={getTranslation(language, "galleryWorkLabel")}
          title={getTranslation(language, "galleryTitle")}
          description={getTranslation(language, "gallerySubtitle")}
          className="mb-12"
        />

        {/* Filter Section — one row: photo categories + videos */}
        <div className="mb-12 flex flex-wrap gap-x-8 gap-y-4">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => {
                setSelectedFilter(filter.id);
                setVideoOpenId(null);
              }}
              aria-pressed={selectedFilter === filter.id}
              className={`text-sm uppercase tracking-widest transition-colors duration-300 ${
                selectedFilter === filter.id
                  ? "text-primary font-bold border-b-2 border-secondary pb-1"
                  : "text-primary/80 hover:text-primary pb-1"
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Grid Section — photos edge to edge, portrait menu pages and videos spaced */}
        <div ref={galleryRef} className="gallery-sections">
          {sections.map(({ id, items }) => {
            const isMenu = id === "menu";
            const isSpaced = id !== "photos";
            const expandLg = isSpaced
              ? []
              : getExpandRowIndices(items.length, 3);
            const expandMd = isSpaced
              ? []
              : getExpandRowIndices(items.length, 2);
            return (
              <div
                key={id}
                className={
                  isSpaced
                    ? "gallery-portrait-grid"
                    : "gallery-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 bg-[#faf9f7] border border-primary/10"
                }
              >
                {items.map((item, index) => {
                  const expandClasses = [
                    expandMd.includes(index) && "gallery-item-expand-md",
                    expandLg.includes(index) && "gallery-item-expand-lg",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  if (item.kind === "video") {
                    const { videoId, title } = item.data;
                    return (
                      <motion.div
                        key={`video-${videoId}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        className="video-tile group relative overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setVideoOpenId(videoId)}
                          className="block w-full h-full cursor-pointer relative text-left"
                          aria-label={`${getTranslation(language, "galleryPlayVideo")}: ${title}`}
                          title={title}
                        >
                          <VideoThumbnail
                            videoId={videoId}
                            title={title}
                            className="video-thumb w-full h-full object-cover object-top"
                          />
                          <div className="video-overlay absolute inset-0">
                            <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                              <div className="flex justify-start">
                                <span className="video-badge">
                                  {getTranslation(language, "galleryShorts")}
                                </span>
                              </div>
                            </div>
                            <div className="flex h-full items-center justify-center">
                              <span className="video-play">
                                <Play
                                  className="ml-1 h-8 w-8 fill-current"
                                  fill="currentColor"
                                />
                              </span>
                            </div>
                          </div>
                          <div className="absolute inset-0 border border-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </button>
                      </motion.div>
                    );
                  }

                  const image = item.data;
                  return (
                    <motion.div
                      key={`${image.category}-${image.title}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className={`group relative ${isMenu ? "gallery-item-menu" : "aspect-[4/3]"} overflow-hidden bg-white ${expandClasses}`}
                    >
                      <a
                        href={image.src}
                        className="gallery-lightbox block w-full h-full cursor-pointer relative"
                      >
                        <ImageWithFallback
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-center justify-center">
                          <span className="bg-white/90 text-primary px-6 py-3 text-sm uppercase tracking-widest font-medium backdrop-blur-sm">
                            {getTranslation(language, "galleryView")}
                          </span>
                        </div>
                      </a>
                    </motion.div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {activeVideo &&
          createPortal(
            <div
              className="video-modal-shell"
              style={
                {
                  position: "fixed",
                  inset: 0,
                  zIndex: 9999,
                  backgroundColor: "rgba(0, 0, 0, 0.92)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                } as CSSProperties
              }
              role="dialog"
              aria-modal="true"
              aria-label={activeVideo.title}
            >
              <button
                type="button"
                onClick={() => {
                  if (suppressBackdropCloseRef.current) {
                    suppressBackdropCloseRef.current = false;
                    return;
                  }
                  setVideoOpenId(null);
                }}
                className="absolute inset-0"
                aria-label="Close video"
              />
              {hasVideoNavigation && (
                <button
                  type="button"
                  onClick={openPrevVideo}
                  className="fixed h-11 w-11 text-white leading-[1] hover:opacity-80 transition-opacity"
                  style={
                    {
                      left: 20,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 10001,
                      fontSize: 48,
                    } as CSSProperties
                  }
                  aria-label="Previous video"
                >
                  &lsaquo;
                </button>
              )}
              {hasVideoNavigation && (
                <button
                  type="button"
                  onClick={openNextVideo}
                  className="fixed h-11 w-11 text-white leading-[1] hover:opacity-80 transition-opacity"
                  style={
                    {
                      right: 20,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 10001,
                      fontSize: 48,
                    } as CSSProperties
                  }
                  aria-label="Next video"
                >
                  &rsaquo;
                </button>
              )}
              <button
                type="button"
                onClick={() => setVideoOpenId(null)}
                className="fixed video-close-btn h-11 w-11 text-white leading-[1] hover:opacity-80 transition-opacity"
                aria-label="Close video"
              >
                &times;
              </button>
              <div
                className="relative overflow-hidden rounded-[20px] bg-black shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
                style={
                  {
                    width: `${videoModalWidth}px`,
                    maxWidth: "92vw",
                    aspectRatio: "9 / 16",
                    zIndex: 10000,
                  } as CSSProperties
                }
              >
                {hasVideoNavigation && (
                  <div
                    className="video-swipe-zone video-swipe-zone-left"
                    onTouchStart={(e) => {
                      const touch = e.changedTouches[0];
                      handleVideoSwipeStart(touch.clientX, touch.clientY);
                    }}
                    onTouchEnd={(e) => {
                      const touch = e.changedTouches[0];
                      handleVideoSwipeEnd(touch.clientX, touch.clientY);
                    }}
                    aria-hidden="true"
                  />
                )}
                {hasVideoNavigation && (
                  <div
                    className="video-swipe-zone video-swipe-zone-right"
                    onTouchStart={(e) => {
                      const touch = e.changedTouches[0];
                      handleVideoSwipeStart(touch.clientX, touch.clientY);
                    }}
                    onTouchEnd={(e) => {
                      const touch = e.changedTouches[0];
                      handleVideoSwipeEnd(touch.clientX, touch.clientY);
                    }}
                    aria-hidden="true"
                  />
                )}
                <iframe
                  src={getYoutubeEmbedUrl(activeVideo.videoId)}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="block h-full w-full border-0"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>,
            document.body
          )}
      </Container>
    </div>
  );
}
