import { estimateGenerationCredits } from "../../lib/model-pricing";
import { HAPPY_WAN_PROVIDER } from "../../lib/happy-wan";
import { SEEDANCE_FLASH_PROVIDER } from "../../lib/seedance-flash";
import {
  videoModelConfig,
  videoModelDefaultDuration,
  videoModelDefaultResolution,
  videoModelDurations,
  videoModelRatios,
  videoModelResolutions
} from "./video-models";

export type StudioAppId = "pet-sing-dance" | "video-translation";
export type PetTemplateCategory = "dance" | "sing";
export type PetAudioVibeId = "template" | "club-bass" | "studio-pop" | "live-stage" | "acoustic-warm";

export type PetAudioVibeOption = {
  id: PetAudioVibeId;
  mixDirective: string;
};

export const PET_AUDIO_VIBES: readonly PetAudioVibeOption[] = [
  {
    id: "template",
    mixDirective:
      "Full-bodied studio-mastered stereo mix with warm sub-bass punch, crisp rhythmic transients, and natural room reverb so the music feels rich, lively, and never dry."
  },
  {
    id: "club-bass",
    mixDirective:
      "Heavy festival-club stereo mix with deep booming 808 sub-bass, punchy sidechained kick drums, wide shimmering synths, and energetic dancefloor club reverb."
  },
  {
    id: "studio-pop",
    mixDirective:
      "Radio-ready polished pop master with bright layered harmonies, tight snare snaps, glossy stereo width, and smooth studio plate reverb."
  },
  {
    id: "live-stage",
    mixDirective:
      "Expansive live concert hall mix with resonant arena reverb, cheering crowd warmth, dynamic live drums, and soaring front-stage presence."
  },
  {
    id: "acoustic-warm",
    mixDirective:
      "Warm intimate acoustic stereo mix with rich wooden body resonance, crisp finger snaps, gentle upright bass warmth, and cozy natural room ambience."
  }
] as const;

export type PetSingDanceTemplate = {
  id:
    | "tiktok-shuffle"
    | "disco-paw"
    | "hiphop-street"
    | "kpop-idol"
    | "salsa-fiesta"
    | "breakdance-spin"
    | "cowboy-country"
    | "ballet-tutu"
    | "dj-neon-rave"
    | "pop-star-sing"
    | "opera-diva"
    | "birthday-song"
    | "rock-guitar"
    | "rap-mic"
    | "jazz-lounge"
    | "karaoke-duet";
  category: PetTemplateCategory;
  emoji: string;
  badge?: "hot" | "viral" | "new" | "funny" | "gift";
  accent: string;
  coverUrl: string;
  recommendedDuration: string;
  audioDirection: string;
  defaultLyrics?: string;
  prompt: string;
};

export const PET_APP_COVER_BASE_URL = "https://media.dreamface.io/apps/pet-sing-dance";

export const PET_APP_ID: StudioAppId = "pet-sing-dance";
export const VIDEO_TRANSLATION_APP_ID: StudioAppId = "video-translation";

export const PET_APP_DEFAULT_PROVIDER = "grok-video";

export const PET_SCENE_SWAP_PROVIDER = "nano-banana-lite" as const;
export const PET_SCENE_SWAP_RATIO = "9:16" as const;
export const PET_SCENE_SWAP_THINKING_LEVEL = "minimal" as const;
export const PET_SCENE_SWAP_OUTPUT_FORMAT = "png" as const;

export const PET_APP_PROVIDER_IDS = [
  "grok-video",
  HAPPY_WAN_PROVIDER,
  "heygen-video",
  "minimax-h3-max-turbo-video",
  "gemini-omni-flash-video",
  SEEDANCE_FLASH_PROVIDER
] as const;

export type PetAppProviderId = (typeof PET_APP_PROVIDER_IDS)[number];

const MAX_PET_APP_DURATION_SECONDS = 15;

export const PET_SING_DANCE_TEMPLATES: readonly PetSingDanceTemplate[] = [
  {
    id: "tiktok-shuffle",
    category: "dance",
    emoji: "🔥",
    badge: "viral",
    accent: "linear-gradient(135deg, #e76f51 0%, #f4a261 52%, #e9c46a 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/tiktok-shuffle.webp`,
    recommendedDuration: "5s",
    audioDirection:
      "124 BPM viral pop-dance chorus drop with punchy four-on-the-floor kick, bouncy sub-bass groove, layered stereo synth chords, crisp finger snaps, lively group handclaps, and warm polished room reverb.",
    prompt:
      "Keep the exact pet from the uploaded photo with identical breed, fur texture, coat markings, eye color, and facial proportions. The pet stands playfully upright in a cozy sunlit living room and performs an adorable viral TikTok dance challenge: crisp rhythmic paw waves, bouncy side-to-side hip wiggles, joyful head bobs, and a cute half-spin right on the beat. Natural soft daylight, crisp 9:16 vertical phone-camera framing with subtle energetic beat bounce, realistic fur physics, no extra limbs, no text, no watermark. Synchronized native audio: 124 BPM full studio-mastered upbeat pop dance chorus with punchy kick, bouncy sub-bass, wide stereo synth chords, crisp snaps, cheerful handclaps, and lively warm room reverb locked to every move."
  },
  {
    id: "disco-paw",
    category: "dance",
    emoji: "🪩",
    badge: "hot",
    accent: "linear-gradient(135deg, #2a9d8f 0%, #264653 55%, #e9c46a 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/disco-paw.webp`,
    recommendedDuration: "5s",
    audioDirection:
      "120 BPM lush 70s funky disco floor filler with slapping octave bassline, wah-wah rhythm guitar chops, soaring disco string swells, bright horn hits, crisp studio claps, and glossy vintage club reverb.",
    prompt:
      "Preserve the exact pet from the uploaded image with faithful fur detail, color patterns, ears, and face identity. The pet grooves upright under shimmering warm disco-ball reflections and soft teal-and-gold party beams, pointing one paw up and stepping rhythmically left and right with lively shoulder bounces, happy expression, and ears bobbing to the groove. Smooth medium vertical tracking shot, cinematic bokeh sparkles, realistic fur motion, no distortions, no text. Synchronized native audio: 120 BPM full stereo 70s disco groove with punchy octave bassline, bright wah-wah guitar chops, lush disco strings, crisp handclaps, and shimmering dancefloor reverb."
  },
  {
    id: "hiphop-street",
    category: "dance",
    emoji: "🕶️",
    badge: "new",
    accent: "linear-gradient(135deg, #1f3943 0%, #2a9d8f 50%, #f4a261 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/hiphop-street.webp`,
    recommendedDuration: "8s",
    audioDirection:
      "96 BPM heavy boom-bap street hip-hop groove with deep saturated 808 kick drums, crackling snare hits, funky stereo brass stabs, vinyl warmth, and subtle open-air street hype ambience.",
    prompt:
      "Keep the exact pet from the reference photo with 100% consistent breed, face, fur markings, and proportions. The pet stands upright on a sun-drenched urban sidewalk bathed in golden-hour rim light, performing a confident street hip-hop routine: sharp rhythmic head nods, slick shoulder pops, cool alternating paw steps, and an energetic bounce with playful attitude. Dynamic low-angle vertical handheld camera with subtle rhythm punch-ins, shallow depth of field, lifelike fur movement, no text or watermark. Synchronized native audio: 96 BPM studio-mastered boom-bap hip-hop beat with booming 808 sub-bass, snappy snares, bold funky brass stabs, and rich stereo groove locked to the choreography."
  },
  {
    id: "kpop-idol",
    category: "dance",
    emoji: "✨",
    badge: "new",
    accent: "linear-gradient(135deg, #6d28d9 0%, #db2777 56%, #f4a261 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/kpop-idol.webp`,
    recommendedDuration: "8s",
    audioDirection:
      "128 BPM high-gloss K-Pop dance-pop chorus explosion with sparkling arpeggiated synths, punchy future-bass drop, layered vocal chops, tight electronic drums, and exuberant live concert hall crowd ambience.",
    prompt:
      "Maintain exact identity fidelity of the pet from the input image, preserving its exact face, ears, coat pattern, and fur texture. The pet performs crisp, upbeat K-Pop idol choreography on a glossy pastel-and-neon concert stage with warm rim spotlights and floating golden confetti sparkles: sharp alternating paw choreography, cheerful jump-step on the chorus drop, adorable paw-to-cheek pose, and bright sparkling eyes toward the camera. Smooth broadcast camera push-in, glossy stage reflections, photorealistic fur physics, no extra paws, no text. Synchronized native audio: 128 BPM glossy studio-mastered K-Pop dance chorus with sparkling layered synths, punchy sub-bass drop, crisp electronic drums, and exuberant concert crowd reverb."
  },
  {
    id: "salsa-fiesta",
    category: "dance",
    emoji: "💃",
    accent: "linear-gradient(135deg, #c2391d 0%, #e76f51 50%, #e9c46a 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/salsa-fiesta.webp`,
    recommendedDuration: "5s",
    audioDirection:
      "108 BPM vibrant Latin salsa fiesta ensemble with driving congas and timbales, punchy trumpet brass melodies, rhythmic piano montuno, warm acoustic bass, and festive outdoor patio reverb.",
    prompt:
      "Preserve the exact pet from the uploaded photo including every fur marking, ear shape, and facial detail. The pet dances a joyful Latin salsa twist on a warm sunlit terracotta patio decorated with softly glowing string lights: playful rhythmic hip shimmy, quick alternating paw taps, cheerful spin, and happy expressive face moving seamlessly to the music. Warm golden sunset lighting, steady medium vertical shot, lifelike motion, no artifacts or text. Synchronized native audio: 108 BPM rich stereo Latin salsa band with lively congas, bright brass trumpet fanfare, piano montuno, acoustic bass, and festive warm patio ambience."
  },
  {
    id: "breakdance-spin",
    category: "dance",
    emoji: "🧢",
    badge: "viral",
    accent: "linear-gradient(135deg, #b45309 0%, #f59e0b 55%, #1f3943 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/breakdance-spin.webp`,
    recommendedDuration: "6s",
    audioDirection:
      "114 BPM classic old-school b-boy breakbeat funk with fat punchy drum breaks, crisp vinyl turntable scratches, funky slapped bassline, brass hits, and warm brick-loft acoustic resonance.",
    prompt:
      "Keep the exact pet from the uploaded photo with faithful breed, coat pattern, ears, and facial proportions. Inside a cozy warm-lit brick loft apartment on a flattened cardboard dance mat, the pet performs an energetic playful b-boy breakdance routine: rhythmic bouncy footwork, quick playful spin, confident paw freeze toward the camera, and joyful grin synced tightly to the beat. Low-angle handheld 9:16 camera with warm tungsten bokeh lamps, realistic fur physics, no extra limbs, no text, no watermark. Synchronized native audio: 114 BPM full-bodied old-school breakbeat funk with booming drum breaks, crisp turntable scratches, funky bassline, and lively loft room reverb."
  },
  {
    id: "cowboy-country",
    category: "dance",
    emoji: "🤠",
    badge: "funny",
    accent: "linear-gradient(135deg, #92400e 0%, #d97706 55%, #fde68a 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/cowboy-country.webp`,
    recommendedDuration: "6s",
    audioDirection:
      "122 BPM toe-tapping country line-dance hoedown with bright acoustic guitar strumming, energetic fiddle melody, bouncy upright bass, rhythmic boot stomps and claps, and warm rustic wooden barn acoustics.",
    prompt:
      "Preserve the exact pet from the reference photo with 100% consistent face, fur texture, and markings. Inside a sun-drenched rustic wooden barn with golden sunbeams and drifting dust motes, the pet stands upright doing a cheerful country line dance: rhythmic heel-toe paw hops, happy side-step shuffle, playful tail wag, and joyful grin looking toward the lens. Warm golden cinematic lighting, steady vertical medium shot, realistic fur motion, no extra paws, no text. Synchronized native audio: 122 BPM lively stereo country line-dance hoedown with bright acoustic guitar twang, upbeat fiddle melody, warm bass, rhythmic stomps and claps, and rustic barn reverb."
  },
  {
    id: "ballet-tutu",
    category: "dance",
    emoji: "🩰",
    badge: "new",
    accent: "linear-gradient(135deg, #f472b6 0%, #fbcfe8 55%, #fef3c7 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/ballet-tutu.webp`,
    recommendedDuration: "6s",
    audioDirection:
      "3/4 time graceful symphonic ballet waltz with sweeping legato orchestral strings, sparkling celesta and harp arpeggios, airy solo flute melody, and lush sunlit concert-studio acoustic reverb.",
    prompt:
      "Keep the exact pet from the uploaded image with identical coat colors, eyes, ears, and facial features. In a bright sunlit classic wooden dance studio with tall arched windows, the pet gracefully stands upright on its hind legs performing a charming whimsical ballet routine: elegant slow pirouette spin, delicate curved front paws lifted overhead, light playful tip-toe bounces, and serene happy expression. Soft diffused morning sunlight, smooth vertical tracking shot, realistic fur movement, no extra limbs, no text. Synchronized native audio: lush stereo classical ballet waltz with sweeping orchestral strings, shimmering celesta chimes, warm harp, playful flute, and spacious studio hall reverb."
  },
  {
    id: "dj-neon-rave",
    category: "dance",
    emoji: "🎧",
    badge: "hot",
    accent: "linear-gradient(135deg, #06b6d4 0%, #6366f1 52%, #ec4899 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/dj-neon-rave.webp`,
    recommendedDuration: "6s",
    audioDirection:
      "128 BPM euphoric mainstage EDM house drop with massive sub-bass kick, pumping sidechained synth chords, crisp hi-hats, riser sweep into drop impact, and huge festival club stereo reverb with cheering crowd.",
    prompt:
      "Preserve the exact pet from the uploaded photo including every fur detail, color pattern, and facial identity. The pet stands upright behind an illuminated DJ turntable booth in a glowing neon rave club with pulsing cyan and magenta laser beams and dancing crowd bokeh, bobbing its head vigorously to the drop, scratching the decks with both front paws, and grinning wildly with pure party energy. Dynamic vertical concert-club camera with subtle beat-synced pulse, realistic fur reflections, no text or watermark. Synchronized native audio: 128 BPM massive stereo festival EDM house drop with booming sub-bass, shimmering supersaw chords, crisp hi-hats, and euphoric club reverb with crowd energy."
  },
  {
    id: "pop-star-sing",
    category: "sing",
    emoji: "🎤",
    badge: "hot",
    accent: "linear-gradient(135deg, #e76f51 0%, #2a9d8f 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/pop-star-sing.webp`,
    recommendedDuration: "8s",
    audioDirection:
      "118 BPM radiant radio-pop chorus with expressive adorable lead singing vocal, lush backing harmonies, shimmering stereo electric guitars, warm bass, punchy live drums, and glossy vocal plate reverb.",
    defaultLyrics: "Light up the night, watch me shine so bright!",
    prompt:
      "Preserve the exact pet from the uploaded photo with identical breed, fur markings, eyes, and natural proportions. Close-to-medium vertical portrait of the pet passionately singing a joyful pop chorus into a sleek vintage chrome studio microphone under warm amber and teal concert spotlights with soft bokeh lights behind. Natural expressive mouth opening, jaw movement, ear twitches, and emotional head sway tightly synced to each melodic phrase as the pet holds the spotlight like a superstar. Photorealistic fur detail, cinematic shallow depth of field, no distorted anatomy, no text. Synchronized native audio: 118 BPM full studio-mastered pop vocal chorus with charming expressive singing voice, lush backing harmonies, shimmering guitars, warm bass, punchy drums, and glossy stage reverb."
  },
  {
    id: "opera-diva",
    category: "sing",
    emoji: "🎭",
    badge: "funny",
    accent: "linear-gradient(135deg, #172b32 0%, #b0851a 58%, #e9c46a 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/opera-diva.webp`,
    recommendedDuration: "8s",
    audioDirection:
      "Dramatic grand symphony orchestra with sweeping cello and violin swells, rich timpani resonance, soaring comedic operatic vibrato lead vocal, and magnificent deep opera-house hall reverb.",
    defaultLyrics: "O sole mio, bravo, mia bella stella!",
    prompt:
      "Keep the exact pet from the uploaded photo with faithful coat colors, facial structure, and fur texture. The pet performs a hilariously dramatic grand opera aria under a single warm golden theater spotlight against rich crimson velvet curtains: lifting its chin proudly, wide expressive eyes, rhythmic dramatic mouth and jaw motion holding a high vibrato note, and raising one paw passionately to its chest. Slow cinematic vertical dolly-in, theatrical golden rim light, realistic fur and whiskers, no text or watermark. Synchronized native audio: soaring comedic operatic singing voice with expressive vibrato over sweeping orchestral strings, warm brass, and grand opera-house acoustic reverb."
  },
  {
    id: "birthday-song",
    category: "sing",
    emoji: "🎂",
    badge: "gift",
    accent: "linear-gradient(135deg, #2a9d8f 0%, #e9c46a 55%, #e76f51 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/birthday-song.webp`,
    recommendedDuration: "8s",
    audioDirection:
      "112 BPM heartwarming cheerful birthday celebration song with bright ukulele and acoustic guitar strums, warm glockenspiel sparkles, upbeat bass, joyful group claps, sweet melodic lead vocal, and cozy festive room reverb.",
    defaultLyrics: "Happy birthday to you, every wish comes true!",
    prompt:
      "Keep the exact pet from the uploaded image with identical face, fur texture, and markings. The pet sits warmly in a festive birthday celebration setting surrounded by glowing golden candle bokeh, soft fairy lights, and gentle floating pastel confetti, bobbing its head cheerfully and singing a happy birthday serenade directly into the camera with cute rhythmic mouth movements, sparkling eyes, and happy energy. Warm cozy cinematic lighting, steady vertical medium close-up, photorealistic fur physics, no extra limbs, no text. Synchronized native audio: 112 BPM full warm stereo birthday celebration song with sweet joyful singing vocals, bright ukulele, twinkling bells, festive claps, and cozy room reverb."
  },
  {
    id: "rock-guitar",
    category: "sing",
    emoji: "🎸",
    badge: "hot",
    accent: "linear-gradient(135deg, #991b1b 0%, #ea580c 55%, #fbbf24 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/rock-guitar.webp`,
    recommendedDuration: "6s",
    audioDirection:
      "132 BPM stadium rock anthem with wide crunchy overdriven electric guitar power chords, thundering live arena drums, driving bassline, high-energy playful rock singing vocal, and big arena crowd reverb.",
    defaultLyrics: "Turn it up loud, shake the whole crowd!",
    prompt:
      "Preserve the exact pet from the uploaded photo with identical breed, face, ears, and fur markings. The pet stands upright on a smoky arena rock concert stage under glowing amber and cool blue stage spotlights, strumming a mini electric guitar with its front paws while enthusiastically singing and headbanging to a stadium rock anthem with expressive rhythmic mouth motion and fierce hilarious joy. Dynamic low-angle vertical concert shot, drifting stage haze, photorealistic fur detail, no extra limbs, no text. Synchronized native audio: 132 BPM full stereo stadium rock anthem with crunchy power-chord guitars, pounding arena drums, thick bass, high-energy rock vocals, and roaring concert reverb."
  },
  {
    id: "rap-mic",
    category: "sing",
    emoji: "🎙️",
    badge: "viral",
    accent: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 52%, #f59e0b 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/rap-mic.webp`,
    recommendedDuration: "6s",
    audioDirection:
      "140 BPM modern hip-hop trap banger with chest-thumping 808 sub-bass glides, crisp rolling hi-hats, punchy snare, moody synth bell loop, confident rhythmic freestyle rap vocal with tight studio vocal presence and ad-libs.",
    defaultLyrics: "Fresh paws on the mic, yeah I own this beat!",
    prompt:
      "Keep the exact pet from the reference photo with 100% consistent face, fur texture, and markings. Inside a moody purple-and-amber recording studio booth, the pet stands upright spitting a fast rhythmic freestyle rap verse into a suspended black studio condenser microphone with pop filter: crisp rhythmic mouth movement, confident head nods, and one front paw gesturing dynamically on the beat. Cinematic shallow depth of field, warm studio tube glow, lifelike fur and whiskers, no extra paws, no text. Synchronized native audio: 140 BPM studio-mastered hip-hop trap beat with heavy 808 sub-bass, crisp hi-hat rolls, confident playful rap vocal flow, hype ad-libs, and warm studio booth ambience."
  },
  {
    id: "jazz-lounge",
    category: "sing",
    emoji: "🎷",
    accent: "linear-gradient(135deg, #451a03 0%, #b45309 55%, #f59e0b 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/jazz-lounge.webp`,
    recommendedDuration: "8s",
    audioDirection:
      "84 BPM velvety vintage jazz lounge ballad with smoky tenor saxophone fills, warm upright walking bass, soft brushed snare drums, lush Rhodes piano chords, smooth crooning vocal, and intimate warm club reverb.",
    defaultLyrics: "Moonlight and velvet, sway slow with me...",
    prompt:
      "Preserve the exact pet from the uploaded photo including exact fur texture, eyes, and facial proportions. Inside an intimate candlelit vintage jazz lounge with warm golden bokeh lamps, the pet leans smoothly toward a gleaming retro gold ribbon microphone, gently swaying its head with eyes softly blinking as it croons a soulful smooth jazz ballad with expressive rhythmic mouth motion. Warm filmic amber lighting, slow gentle vertical push-in, lifelike fur physics, no text or watermark. Synchronized native audio: 84 BPM velvety stereo jazz lounge ballad with warm tenor saxophone, walking upright bass, soft brushed drums, lush piano chords, charming crooning vocals, and intimate warm club reverb."
  },
  {
    id: "karaoke-duet",
    category: "sing",
    emoji: "🎶",
    badge: "funny",
    accent: "linear-gradient(135deg, #db2777 0%, #7c3aed 55%, #06b6d4 100%)",
    coverUrl: `${PET_APP_COVER_BASE_URL}/karaoke-duet.webp`,
    recommendedDuration: "6s",
    audioDirection:
      "122 BPM high-energy KTV party pop sing-along chorus with bright stereo synth chords, bouncy dance-pop beat, expressive belted karaoke vocal with lush echo reverb, and cheerful party clapping in the room.",
    defaultLyrics: "Sing it out loud, we own tonight!",
    prompt:
      "Keep the exact pet from the uploaded image with identical face, fur patterns, and natural proportions. Sitting upright on a plush sofa inside a vibrant colorful KTV karaoke lounge lit by rainbow disco reflections and warm fairy lights, the pet grips a shiny wireless karaoke microphone with both front paws and belts out an emotional upbeat pop sing-along chorus with wide expressive mouth motion, bobbing ears, and joyful party energy. Candid vertical handheld party framing, photorealistic fur detail, no extra limbs, no text. Synchronized native audio: 122 BPM full-bodied KTV party pop chorus with expressive belted singing vocals, classic karaoke echo reverb, bright synths, bouncy drums, and joyful party clapping."
  }
];

export function isPetAppProvider(provider: string): provider is PetAppProviderId {
  return (PET_APP_PROVIDER_IDS as readonly string[]).includes(provider);
}

export function petAppTemplateById(id?: string | null): PetSingDanceTemplate {
  return PET_SING_DANCE_TEMPLATES.find((item) => item.id === id) || PET_SING_DANCE_TEMPLATES[0];
}

export function petAppDurationsForProvider(provider: PetAppProviderId): string[] {
  const supported = videoModelDurations(provider);
  const bounded = supported.filter((value) => {
    const seconds = Number.parseInt(value, 10);
    return Number.isFinite(seconds) && seconds <= MAX_PET_APP_DURATION_SECONDS;
  });
  return bounded.length > 0 ? bounded : supported;
}

export function petAppResolutionsForProvider(provider: PetAppProviderId): string[] {
  return videoModelResolutions(provider);
}

export function petAppRatioForProvider(provider: PetAppProviderId): string {
  const ratios = videoModelRatios(provider, "image-to-video");
  if (ratios.includes("9:16")) return "9:16";
  if (ratios.includes("source")) return "source";
  return ratios[0] || "source";
}

export function normalizePetAppDuration(provider: PetAppProviderId, current: string): string {
  const options = petAppDurationsForProvider(provider);
  if (options.includes(current)) return current;
  const fallback = videoModelDefaultDuration(provider);
  return options.includes(fallback) ? fallback : options[0] || "5s";
}

export function normalizePetAppResolution(provider: PetAppProviderId, current: string): string {
  const options = petAppResolutionsForProvider(provider);
  if (options.includes(current)) return current;
  const fallback = videoModelDefaultResolution(provider);
  return options.includes(fallback) ? fallback : options[0] || "480p";
}

export function petAppProviderLabel(provider: PetAppProviderId): string {
  return videoModelConfig(provider)?.meta.shortLabel || videoModelConfig(provider)?.meta.label || provider;
}

export function buildPetSceneSwapPrompt(template: PetSingDanceTemplate): string {
  const rolePhrase =
    template.category === "sing"
      ? "performing as the lead singer in the exact same upright pose, stage spot, and microphone framing"
      : "performing in the exact same dancing pose, upright stance, and stage spot";
  return `Image 1 is the exact 9:16 stage template. Image 2 is the user's pet photo. Replace ONLY the pet subject in Image 1 with the exact pet from Image 2, preserving the user's pet's exact breed, fur texture, coat colors, markings, ears, eye color, and facial proportions. Keep 100% of Image 1's background, stage props, lighting, color palette, shadows, camera angle, and 9:16 vertical composition unchanged. Place the user's pet naturally into Image 1 ${rolePhrase}, matching Image 1's lighting and depth of field seamlessly. There must be ONLY ONE pet in the frame, photorealistic, sharp focus, no text, no watermark.`;
}

export function buildPetVideoAnimationPrompt(
  template: PetSingDanceTemplate,
  customPrompt?: string,
  options?: { audioVibe?: PetAudioVibeId; customLyrics?: string }
): string {
  const body = customPrompt?.trim() || template.prompt;
  const vibe = PET_AUDIO_VIBES.find((item) => item.id === (options?.audioVibe || "template")) || PET_AUDIO_VIBES[0];
  const lyrics = (options?.customLyrics ?? template.defaultLyrics ?? "").trim();
  const lyricsClause =
    lyrics && (template.category === "sing" || Boolean(options?.customLyrics?.trim()))
      ? ` Expressive melodic singing vocal tightly lip-synced to the pet's mouth performing the lyric hook: "${lyrics}".`
      : "";
  return `AUDIO & MUSIC DIRECTION (high priority — rich, full-bodied stereo sound, never dry or thin): ${template.audioDirection} ${vibe.mixDirective}${lyricsClause} VISUAL ANIMATION: Starting from the exact composited first frame, keep the pet's exact identity, fur markings, stage background, props, lighting, and 9:16 composition consistent throughout. ${body}`;
}

export function estimatePetSceneSwapCredits(
  template: PetSingDanceTemplate = PET_SING_DANCE_TEMPLATES[0],
  pricingTime?: number
): number {
  return estimateGenerationCredits({
    mode: "image",
    provider: PET_SCENE_SWAP_PROVIDER,
    outputFormat: PET_SCENE_SWAP_OUTPUT_FORMAT,
    thinkingLevel: PET_SCENE_SWAP_THINKING_LEVEL,
    hasReferences: true,
    referenceCount: 2,
    numImages: 1,
    promptText: buildPetSceneSwapPrompt(template),
    pricingTime
  });
}

export function estimatePetVideoCredits({
  provider,
  duration,
  resolution,
  pricingTime
}: {
  provider: PetAppProviderId;
  duration: string;
  resolution: string;
  pricingTime?: number;
}): number {
  return estimateGenerationCredits({
    mode: "video",
    provider,
    videoWorkflow: "image-to-video",
    duration,
    resolution,
    generateAudio: true,
    hasReferences: true,
    referenceCount: 1,
    pricingTime
  });
}

export function estimatePetAppCredits({
  provider,
  duration,
  resolution,
  pricingTime,
  template,
  includeSceneSwap = true
}: {
  provider: PetAppProviderId;
  duration: string;
  resolution: string;
  pricingTime?: number;
  template?: PetSingDanceTemplate;
  includeSceneSwap?: boolean;
}): number {
  const videoCredits = estimatePetVideoCredits({ provider, duration, resolution, pricingTime });
  if (!includeSceneSwap) return videoCredits;
  return estimatePetSceneSwapCredits(template || PET_SING_DANCE_TEMPLATES[0], pricingTime) + videoCredits;
}
