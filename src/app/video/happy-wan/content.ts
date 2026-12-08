import {
  HAPPY_WAN_GUIDE_PATH,
  HAPPY_WAN_PROVIDER,
  HAPPY_WAN_PROMOTION_END,
  happyWanEndpoint,
  isHappyWanPromotion
} from "../../../lib/happy-wan";
import { estimateGenerationCredits } from "../../../lib/model-pricing";

export const PAGE_PATH = HAPPY_WAN_GUIDE_PATH;
export const RELEASED_AT = "2026-12-08";
export const UPDATED_AT = "2026-12-08";
export const PROMO_END_ISO = new Date(HAPPY_WAN_PROMOTION_END).toISOString();

export const OFFICIAL_DOC_URL = "https://alidocs.dingtalk.com/i/nodes/Gl6Pm2Db8DMGQKRatyO5jnrBWxLq0Ee4";
export const OFFICIAL_WEB_URL = "https://www.happywan.cn/";
export const OFFICIAL_API_URL = "https://www.qianwenai.com/models/happywan";
export const FAL_LANDING_URL = "https://fal.ai/happy-wan";
export const FAL_T2V_URL = `https://fal.ai/models/${happyWanEndpoint("text-to-video")}`;
export const FAL_I2V_URL = `https://fal.ai/models/${happyWanEndpoint("image-to-video")}`;
export const FAL_R2V_URL = `https://fal.ai/models/${happyWanEndpoint("reference-to-video")}`;

const DEMO_CDN = "https://ir7z8qsacw4tk54b.public.blob.vercel-storage.com/happy-wan";

export const SOCIAL_IMAGE_URL = `${DEMO_CDN}/hero-skate.jpg`;

export type HappyWanDemoVideo = {
  id: string;
  group: "hero" | "capability" | "gallery";
  tagEn: string;
  tagZh: string;
  titleEn: string;
  titleZh: string;
  videoUrl: string;
  posterUrl: string;
  prompt?: string;
};

function demo(
  id: string,
  group: HappyWanDemoVideo["group"],
  tagEn: string,
  tagZh: string,
  titleEn: string,
  titleZh: string,
  prompt?: string
): HappyWanDemoVideo {
  return {
    id,
    group,
    tagEn,
    tagZh,
    titleEn,
    titleZh,
    videoUrl: `${DEMO_CDN}/${id}.mp4`,
    posterUrl: `${DEMO_CDN}/${id}.jpg`,
    ...(prompt ? { prompt } : {})
  };
}

export const HERO_DEMO_VIDEO: HappyWanDemoVideo = demo(
  "hero-skate",
  "hero",
  "Official Demo · Native Audio",
  "官方示例 · 原生音画",
  "Made with HappyWan",
  "HappyWan 官方实拍级示例"
);

export const CAPABILITY_DEMO_VIDEOS: readonly HappyWanDemoVideo[] = [
  demo("feature-long-form", "capability", "45s Single Pass", "45 秒直出", "Complete 45-Second Scene", "单次 45 秒完整剧情"),
  demo("feature-rug-v2", "capability", "Consistency", "角色一致性", "Woven Characters · Full 45s", "毛毡织物角色全程一致"),
  demo("feature-diner", "capability", "Performance", "演技与对白", "Two-Hander Diner Scene", "复古餐厅双人对手戏"),
  demo("feature-noir", "capability", "Style Transfer", "黑白胶片", "4:3 Classic Film Noir", "4:3 经典黑色电影风格"),
  demo("feature-wildlife", "capability", "Cinematic Realism", "写实纪录片", "Nature Documentary Realism", "自然纪录片写实光影"),
  demo("feature-jazz", "capability", "Native Audio", "原生同步音乐", "Live Jazz Set & Sound", "现场爵士乐音画同出"),
  demo("feature-cat-anchor", "capability", "Multi-Shot", "多镜头切换", "Studio Anchor to Field Cut", "演播室到外景连贯切镜"),
  demo("feature-claymation", "capability", "Animation", "定格动画", "Stop-Motion Claymation", "黏土定格动画与配音")
];

export const GALLERY_DEMO_VIDEOS: readonly HappyWanDemoVideo[] = [
  demo(
    "feature-monster",
    "gallery",
    "45s · Comedy",
    "45 秒 · 喜剧大片",
    "The Polite Monster",
    "礼貌的百米怪兽",
    "A disaster-movie-style comedy where a polite hundred-metre monster in a tiny necktie, carrying a shipping-container briefcase, tiptoes through a rainy city at rush hour saying 'sorry, excuse me' because he is late for work."
  ),
  demo(
    "example-lantern-market",
    "gallery",
    "45s · Fantasy",
    "45 秒 · 奇幻",
    "Floating Lantern Market",
    "水上巨龟灯笼夜市",
    "A 45-second sequence from a fantasy film: at night, a girl glides on a small boat through a floating lantern market on a vast lake, where the stalls float on the backs of giant sleeping turtles. Characters: MEI, a 12-year-old girl, short black bob, oversized indigo jacket, a paper lantern in her hand. Look: 35mm cinema, warm lantern light reflected on black water, mist, deep blues and amber, real faces and textures, never cartoonish. Camera: tight, intimate and always moving with purpose — wide-angle lenses (18-24mm) held inches from faces and hands, or long lenses compressing tightly on the action; real operator energy, physical handheld and Steadicam, decisive fast moves timed to the action, real focus pulls, strong natural motion blur, shallow depth of field, so it feels like real footage shot on set, never like CGI. 0-7s: Camera skimming just above the black water, then dipping halfway under the surface, as Mei's little boat glides into the mist toward hundreds of lights. 7-14s: Steadicam close behind her shoulder as the boat passes between giant turtle shells carrying wooden stalls, steam rising from noodle pots, lanterns swaying. 14-21s: Long-lens handheld snapping between faces: an old woman selling glowing fruit, a boy juggling fireflies, Mei's eyes full of lights. 21-29s: Camera passing through a curtain of hanging paper lanterns into a hidden circle of boats where musicians play on a turtle's back. 29-37s: The one slow push-in of the film: the giant turtle beneath the market opens one ancient eye right beside Mei's boat; she holds her breath and smiles. 37-45s: Crane rising high above the lake: the whole market drifts slowly forward on the turtles' backs, a river of lights under the stars. Sound: water lapping, distant chatter and sizzling food, wind chimes, plucked strings and a bamboo flute, the slow deep breath of the turtle. Use hard cuts only between shots, no morphing or dissolves. Keep every character identical in every shot. No subtitles, no captions, no on-screen text, no readable words, no logos, no brand names, no watermarks."
  ),
  demo(
    "example-gravity-monk",
    "gallery",
    "45s · Game CG",
    "45 秒 · 游戏实机",
    "The Gravity Monk",
    "反转重力空中修道院",
    "A 45-second gameplay capture from a third-person puzzle-adventure video game: a young monk runs through a floating monastery where gravity flips onto every wall. Characters: KAI, a young monk in saffron robes with a shaved head, bare feet, a glowing blue bracelet that controls gravity. Look: next-generation game engine, realistic lighting, floating stone monastery above a sea of clouds, staircases on every surface, minimal HUD with no readable text. Third-person game camera kept close and dynamic: tight over-the-shoulder, swinging around on every gravity flip, slow-motion orbit on key moments. 0-7s: Tight over-the-shoulder follow camera as Kai runs up a long stone staircase above the clouds, robes flapping, prayer flags snapping. 7-14s: He touches his bracelet; blue light pulses and the camera swings 90 degrees with him as he steps onto the wall and keeps running on it, the world turned sideways. 14-21s: Follow camera close behind as he leaps from the wall to the ceiling of a great hall; hanging bells now stand upright around him. 21-29s: Slow-motion 360-degree orbit around Kai in mid-air as gravity flips again; loose stones, water and incense smoke all fall upward with him. 29-37s: Camera skimming behind him across a waterfall that pours sideways, then whipping around to his face as he lands on a floating bridge. 37-45s: Camera rising behind him as he reaches the top of the monastery; the whole structure slowly rotates around him and the clouds below glow gold at sunset. Sound: footsteps on stone, deep temple bells, the whoosh and low hum of each gravity flip, water roaring, wind; a calm game score with flutes and strings. Use hard cuts only between shots, no morphing or dissolves. Keep every character identical in every shot. No subtitles, no captions, no on-screen text, no readable words, no logos, no brand names, no watermarks."
  ),
  demo(
    "example-eagle-huntress",
    "gallery",
    "45s · Documentary",
    "45 秒 · 纪录片",
    "The Eagle Huntress",
    "阿尔泰山晨曦驯鹰少女",
    "A 45-second sequence from a nature documentary film: in the Altai mountains at dawn, a young eagle huntress on horseback releases her golden eagle, and the camera flies with it. Characters: AIGERIM, a 14-year-old girl with rosy wind-burnt cheeks, fox-fur hat, embroidered red wool coat, thick leather glove; her golden eagle, dark brown with golden nape, leather hood. Look: 35mm documentary cinema, low golden sunrise, frost, breath vapour, vast snowy peaks, real textures. Camera: tight, intimate and always moving with purpose — wide-angle lenses (18-24mm) held inches from faces and hands, or long lenses compressing tightly on the action; real operator energy, physical handheld and Steadicam, decisive fast moves timed to the action, real focus pulls, strong natural motion blur, shallow depth of field, so it feels like real footage shot on set, never like CGI. 0-7s: Long-lens handheld snapping tight on Aigerim's face as she rides at a gallop along a snowy ridge, breath steaming, the hooded eagle on her raised fist. 7-13s: Fast dolly-in to extreme close-up as her gloved fingers pull the leather hood off. The eagle's golden eye opens, pupil tightening in the sunlight. 13-21s: Camera launching with the eagle off her fist and riding just behind its wings, skimming the ridge, wind roaring, her figure dropping away below. 21-29s: FPV dive alongside the eagle down a steep snow gully, threading between rocks, powder snow exploding past the lens. 29-37s: The one slow push-in of the film: the eagle glides in a wide circle over the valley, sunlight through its wing feathers, mountains to the horizon. 37-45s: Tight 360-degree orbit around Aigerim as the eagle lands back on her glove in a burst of snow; she laughs, breath steaming, sun behind her. Sound: wind, hooves on frozen snow, leather creaking, the eagle's sharp cry, roaring air during the flight, her breath and laugh. A low throat-singing drone rises softly from 29s. Use hard cuts only between shots, no morphing or dissolves. Keep every character identical in every shot. No subtitles, no captions, no on-screen text, no readable words, no logos, no brand names, no watermarks."
  ),
  demo(
    "example-viking-serpent",
    "gallery",
    "45s · Epic VFX",
    "45 秒 · 史诗特效",
    "The Viking Sea Serpent",
    "维京长船与巨型海蛇",
    "A 45-second sequence from a Viking epic: a longship crosses a stormy northern sea when a gigantic sea serpent rises and coils around it. Characters: SIGRID, a Viking shield-maiden in her thirties, long blond braids, fur cloak over chainmail, a carved axe. Look: 35mm epic cinema, grey storm light, real ocean, rain, wet wood, real faces, 21:9. Camera: tight, intimate and always moving with purpose — wide-angle lenses (18-24mm) held inches from faces and hands, or long lenses compressing tightly on the action; real operator energy, physical handheld and Steadicam, decisive fast moves timed to the action, real focus pulls, strong natural motion blur, shallow depth of field, so it feels like real footage shot on set, never like CGI. 0-7s: Wide, helicopter skimming low over the waves toward the ship, then rising past the prow: a single dragon-headed longship in a raging grey sea, oars rising and falling. 7-14s: Close-up, 21mm lens inches from her face, Steadicam swinging around to the front as Sigrid stands at the prow, rain on her face, watching the water. The sea goes strangely calm. 14-22s: Camera skimming the water beside the hull, then dipping under as a colossal serpent's back rises out of the sea beside the ship, endless scales gliding past like an island. 22-30s: Low angle, crane rising fast up the mast with the head as the serpent's head rises high above the mast, eyes like lanterns, water pouring off it; the crew drop their oars. 30-38s: Tight 360° orbit around Sigrid on the deck as it coils around the ship; Sigrid steps forward, axe raised, and does not run. 38-45s: The one slow push-in of the film, over her shoulder toward its eye, as the serpent lowers its head until its eye is level with her, studies her, then sinks slowly back into the sea, leaving the ship untouched. Sound: storm, creaking ship, rowing chants, sudden silence, the vast hiss of the serpent's scales against the water, a deep groan, then waves; a low throat-singing drone. Use hard cuts only between shots, no morphing or dissolves. Keep every character identical in every shot. No subtitles, no captions, no on-screen text, no logos, no watermarks."
  ),
  demo(
    "example-vhs-birthday",
    "gallery",
    "45s · 1989 VHS",
    "45 秒 · 复古 VHS",
    "The Birthday Sighting",
    "1989 家庭录像机神秘目击",
    "A 45-second home video recorded on a VHS camcorder in 1989: a family filming a child's birthday party in the backyard when something huge passes in the sky. Characters: The DAD (behind the camera, only his voice), LILY, a girl turning seven with a paper crown, MOM, in a pastel sweater. Look: authentic 1989 VHS camcorder footage, 4:3, soft blurry image, colour bleed, tracking lines, date stamp in the corner reading 'JUN 17 1989', auto-focus hunting, handheld. 0-8s: The camcorder pushes in close to Lily's face over the candles: a sunny suburban backyard, balloons, kids running. Lily blows out seven candles; everybody claps. 8-15s: The camcorder whips to Mom laughing, then to the dog stealing a hot dog. 15-22s: All the kids suddenly stop and look up. The camcorder jerks fast up to the sky. 22-32s: The dad runs a few steps, camcorder bouncing, zooming in hard: a gigantic silent triangular craft with soft white lights slides over the houses, so big it covers the whole sky; the auto-focus hunts. 32-40s: The camcorder snaps back down to the balloons and follows them up; the image distorts with tracking lines; balloons drift up toward the craft. 40-45s: It passes; sunlight returns. The camcorder swings down close onto Lily, still holding her cake knife. LILY (amazed): \"Can I wish again?\" Sound: camcorder hiss, kids laughing, birthday cheers, a dog barking, then sudden silence and a deep vibrating hum, then wind. Use hard cuts only between shots, no morphing or dissolves. Keep every character identical in every shot. No subtitles, no captions, no on-screen text, no logos, no watermarks."
  ),
  demo(
    "example-hundred-year-oak",
    "gallery",
    "45s · One-Take",
    "45 秒 · 一镜到底",
    "One Hundred Years of an Oak",
    "百年橡树四季流转",
    "A 45-second single continuous hyperlapse shot circling one oak tree alone in a field, over one hundred years: seasons, people and lives passing beneath it. Look: photoreal, large-format, one continuous hyperlapse camera that orbits the tree the whole time and glides in close for every human moment, time accelerating smoothly, light and seasons changing, 21:9. 0-9s: The camera skims fast across the field at grass height toward a young oak in spring; a farmer with a horse plough passes; seasons flicker by. 9-18s: The camera circles close around the trunk as the tree grows; two children climb it; a rope swing appears; snow, then blossom. 18-27s: The camera glides in to an extreme close-up of the bark as a young couple carves their initials, then later a wedding photo is taken under it; the tree is now huge. 27-36s: The camera sweeps around to their faces as the couple, now old, sit on a bench under it; storms pass; a branch breaks; the field becomes a meadow of flowers. 36-45s: The one slow push-in of the film, as a little girl places a flower on the bench, sits on the swing, and swings as the sun sets behind the giant old oak. Sound: wind in leaves through every season, birds, children laughing, rain, snow silence, and a gentle piano theme that grows with the tree. One single continuous take, absolutely no cuts, no transitions. Keep every character identical throughout. No subtitles, no captions, no on-screen text, no logos, no watermarks."
  ),
  demo(
    "example-last-day-dinosaurs",
    "gallery",
    "45s · Prehistoric",
    "45 秒 · 史前巨兽",
    "Last Day of the Dinosaurs",
    "6600 万年前恐龙的最后一天",
    "A 45-second sequence shot like a modern nature documentary filmed 66 million years ago: dinosaurs in a misty forest on their last day, as an asteroid crosses the sky. Look: high-end natural history cinematography, long lenses, morning mist, real-looking animals with skin, scars and feathers, natural light. Camera: tight, intimate and always moving with purpose — wide-angle lenses (18-24mm) held inches from faces and hands, or long lenses compressing tightly on the action; real operator energy, physical handheld and Steadicam, decisive fast moves timed to the action, real focus pulls, strong natural motion blur, shallow depth of field, so it feels like real footage shot on set, never like CGI. 0-8s: Camera skimming just above the river surface, then dipping under beside the giant legs: a misty prehistoric river at dawn; a herd of long-necked sauropods drinks, their breath steaming. 8-15s: Long-lens handheld, compressed tight on its eye, then whipping with it: a huge feathered predator stalks through ferns, its eye moving, birds of the age taking off. 15-22s: Camera passing through the ferns into a close-up: a small feathered dinosaur mother guards her nest of eggs in the roots of a giant tree. 22-30s: Fast whip pan from the animals to the sky. All the animals look up at once. A bright streak crosses the sky, growing brighter. 30-38s: Wide, crane rocketing up above the canopy: a blinding flash on the horizon, the sky turns orange; a wall of light rises far away. 38-45s: The one slow push-in of the film, to an extreme close-up on her eye, as the little mother shields her eggs with her feathered arms as the wind arrives and the light floods everything. Silence. Sound: birdsong and insects, deep sauropod calls, rustling ferns, the predator's low breath, an approaching roar in the sky, then a deep boom and total silence; no narration. Use hard cuts only between shots, no morphing or dissolves. Keep every character identical in every shot. No subtitles, no captions, no on-screen text, no logos, no watermarks."
  ),
  demo(
    "example-storm-chasers",
    "gallery",
    "45s · Action",
    "45 秒 · 实拍灾难",
    "The Storm Chasers",
    "风暴追逐者直面龙卷风",
    "A 45-second sequence shot like a real storm-chasing documentary: two chasers race across the plains as a monster supercell drops a tornado right in front of them. Characters: JESS, a woman in her thirties, red cap, holding a camera; DAN, a man in his forties, beard, driving. Look: real documentary footage, handheld cameras, dash cam and drone shots, dramatic natural light under the storm, green-black sky, rain on the lens. Camera: tight, intimate and always moving with purpose — wide-angle lenses (18-24mm) held inches from faces and hands, or long lenses compressing tightly on the action; real operator energy, physical handheld and Steadicam, decisive fast moves timed to the action, real focus pulls, strong natural motion blur, shallow depth of field, so it feels like real footage shot on set, never like CGI. 0-6s: Drone diving fast out of the cloud base and dropping to skim inches above the wheat beside the truck: a gigantic rotating supercell, a mothership cloud spinning over endless wheat fields, a single pickup truck racing on a dirt road. 6-12s: Inside the truck, 18mm lens inches from their faces, long-lens handheld snapping between them: Dan drives fast, Jess films out of the window, wipers on full. JESS (excited, scared): \"It's dropping. It's dropping!\" 12-20s: Vehicle-mounted camera on the hood inches from the glass, racing forward, then rack focus from the rain on the windscreen to the funnel: a funnel snakes down from the cloud and touches the ground, throwing up a wall of dust and debris. 20-28s: They stop; Steadicam close behind Jess's shoulder as she jumps out, then sweeping around to her face: the tornado crosses the road 300 metres ahead, wide as a stadium, power poles snapping one by one. 28-36s: Drone banking hard and circling the funnel at low altitude: the tornado tears through a field, sucking up a red barn's roof, debris orbiting in the air. 36-45s: Close-up on the two chasers, the one slow push-in of the film, rack focus to the sky behind them as the tornado ropes out into a thin twisting thread and lifts back into the cloud; sunlight breaks through behind them onto the wet fields. Sound: howling wind, rain hammering the truck, the deep freight-train roar of the tornado, snapping wood and metal, the two chasers breathing hard; no music. Use hard cuts only between shots, no morphing or dissolves. Keep every character identical in every shot. No subtitles, no captions, no on-screen text, no logos, no watermarks."
  ),
  demo(
    "example-duel-across-worlds",
    "gallery",
    "45s · Action VFX",
    "45 秒 · 跨界打斗",
    "Duel Across Worlds",
    "跨越异世界一镜对决",
    "A 45-second fight sequence from a big-budget live-action fantasy action film: two warriors duel across completely different worlds, filmed as ONE SINGLE CONTINUOUS SHOT by an impossible weightless camera that no real camera could follow. Each transition to a new world happens inside the camera move itself: the camera dives into a reflection, passes through a blade, or flies through a spark, and comes out in the next world with the fight still going, so the shot never cuts. The choreography is fast, precise and readable, blades and martial arts, no gore.\n\nCharacters (identical in every world):\n- KAEL, a tall man in his thirties, pale skin, shaved head with a thin black tattoo line running from his brow over the top of his skull, a short black beard, wearing a long sleeveless charcoal-grey coat over black wrapped armour, bare muscular arms, fighting with a long straight single-edged sword that glows faintly white along the edge.\n- ISOLDE, a woman in her twenties, dark brown skin, long silver-white hair in one tight braid, piercing amber eyes, a fitted deep crimson armoured bodysuit with gold seams and a short torn crimson half-cape on one shoulder, fighting with two short curved blades and acrobatic kicks.\n\nLook: large-format digital cinema, anamorphic 2.39:1, real skin, real fabric and metal, natural film grain, dramatic motivated light in each world, speed ramps and frozen-time moments, normal human eyes, nobody looks into the lens.\n\n0-6s: World 1, a vast mirror salt flat at dawn under a pink sky. The camera skims just above the water and orbits the two fighters as their blades clash, then dives straight down into the mirror-like water under their feet.\n6-12s: The camera comes up out of the reflection upside down into World 2, a giant ancient temple floating above a sea of clouds at sunset, rolls upright and races alongside them as they fight across the roof, passing under Isolde mid-flip.\n12-18s: Time freezes: Kael's sword frozen mid-swing, Isolde frozen mid-air, sparks hanging in space. The camera glides slowly around them through the frozen sparks, then flies into one glowing spark and out the other side into World 3, a frozen forest of colossal blue ice crystals under green auroras, where time restarts and ice explodes around them.\n18-24s: The camera flies through a crack in a shattering ice pillar and out into World 4, a neon megacity at night in pouring rain, racing along the roof of a speeding elevated train beside the fighters, then swinging out over the void and back.\n24-30s: Kael's blade swings straight at the lens; the camera passes through the reflection on the blade into World 5, a black volcanic plain with a river of glowing lava, rising in a spiral around the two fighters as lava bursts between them.\n30-36s: The camera plunges into the lava glow and emerges in World 6, a sunken cathedral of coral and light under water, drifting slowly between them in slow motion through bubbles and fish, then shooting straight up through a beam of light into World 7, the surface of the Moon, with Earth enormous behind them, dust rising silently with each step.\n36-41s: The camera pulls back so far from the Moon that the fighters become tiny, then races back toward them in one continuous dive, passing through a golden sandstorm world, a moonlit bamboo forest and a field of giant red poppies under lightning, each for barely a second, the fight continuing in each.\n41-45s: The camera lands in World 1 again, the mirror salt flat at dawn, slowly circling the two fighters standing still, blades at each other's throats, their reflections perfect beneath them, ending close on their eyes.\n\nSound: ringing steel, a deep bass whoosh at every world transition, each world with its own instant ambience (wind, clouds, cracking ice, rain and train, lava rumble, muffled underwater, total silence on the Moon), breathing, a driving orchestral and taiko score, then silence and soft water at the end.\n\nOne continuous shot, absolutely no cuts, no dissolves. Kael and Isolde keep exactly the same face, hair, costume and weapons in every world. No subtitles, no captions, no on-screen text, no logos."
  )
];

export const ALL_HAPPY_WAN_DEMOS: readonly HappyWanDemoVideo[] = [
  HERO_DEMO_VIDEO,
  ...CAPABILITY_DEMO_VIDEOS,
  ...GALLERY_DEMO_VIDEOS
];

export const SUGGESTED_PROMPT =
  "A warm sunlit Parisian bakery at dawn. A young baker dusts flour over a rustic sourdough loaf on a wooden counter, then lifts it toward the camera with a proud smile as warm steam rises in golden morning rays. Smooth 35mm handheld dolly-in, realistic skin and bread crust textures, gentle bakery ambience, crackling crust sound, and cheerful soft French accordion background music.";

export function getHappyWanCreditExamples(pricingTime = Date.now()) {
  const promoActive = isHappyWanPromotion(pricingTime);
  const rows = [
    { resolution: "480p", duration: "4s", tier: "entry" as const },
    { resolution: "480p", duration: "5s", tier: "entry" as const },
    { resolution: "480p", duration: "12s", tier: "pro" as const },
    { resolution: "480p", duration: "15s", tier: "pro" as const },
    { resolution: "720p", duration: "4s", tier: "pro" as const },
    { resolution: "1080p", duration: "5s", tier: "pro" as const }
  ].map((item) => ({
    ...item,
    credits: estimateGenerationCredits({
      mode: "video",
      provider: HAPPY_WAN_PROVIDER,
      duration: item.duration,
      resolution: item.resolution,
      pricingTime
    })
  }));
  return { promoActive, rows };
}

export const HAPPY_WAN_MODEL_IDS = [
  happyWanEndpoint("text-to-video"),
  happyWanEndpoint("image-to-video"),
  happyWanEndpoint("reference-to-video")
] as const;
