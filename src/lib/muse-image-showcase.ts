import type { GalleryCategory, GalleryItem } from "./gallery";

export const MUSE_IMAGE_2_CDN = "https://media.dreamface.io/muse-image-2";

export type MuseImage2ShowcaseItem = {
  id: string;
  titleEn: string;
  titleZh: string;
  tagEn: string;
  tagZh: string;
  captionEn: string;
  captionZh: string;
  category: Exclude<GalleryCategory, "All">;
  aspectRatio: "3:2" | "4:3";
  width: number;
  height: number;
  imageUrl: string;
  prompt: string;
};

function showcase(config: Omit<MuseImage2ShowcaseItem, "imageUrl">): MuseImage2ShowcaseItem {
  return {
    ...config,
    imageUrl: `${MUSE_IMAGE_2_CDN}/${config.id}.jpg`
  };
}

export const MUSE_IMAGE_2_SHOWCASE_ITEMS: readonly MuseImage2ShowcaseItem[] = [
  showcase({
    id: "gallery-01-desert-delivery",
    titleEn: "Desert Diner Birthday Delivery",
    titleZh: "荒漠餐厅生日送达",
    tagEn: "35mm Road-Film Still · 3:2",
    tagZh: "公路电影剧照 · 3:2",
    captionEn: "Hard midday sun, bending candle flame in hot wind, and natural awning bounce light.",
    captionZh: "正午强光、热风吹斜的蜡烛与门廊反射光，极具公路电影质感。",
    category: "Games & Film",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "A dryly comic road-film still in a wide, static composition outside an isolated desert diner at midday. A formally dressed courier stands beside a refrigerated truck, holding a small birthday cake level with both hands. A diner cook faces him from the shaded doorway, still holding a spatula, while a single candle on the cake bends in the hot wind. The courier's shoes sink slightly into loose roadside sand, and his jacket pulls sideways in the same wind. Hard sunlight washes detail from his exposed cheek, knuckles and white shirt collar; his black jacket folds merge into dark masses. Cooler reflected light opens the cook's face beneath the awning. The truck's metal side reflects pale sand and a narrow strip of blue sky. Leave substantial empty desert around the figures, with restrained color and slight highlight halation."
  }),
  showcase({
    id: "gallery-12-origami-herd",
    titleEn: "Origami Deer Herd at Dawn",
    titleZh: "雪谷折纸鹿群晨曦",
    tagEn: "Surreal 35mm Film · 3:2",
    tagZh: "35mm 胶片超现实 · 3:2",
    captionEn: "Faceted cream paper planes catching horizontal sunrise light with damp folded creases in snow.",
    captionZh: "硬朗折纸切面承接水平晨光，雪地湿润纤维与长蓝投影物理细节逼真。",
    category: "Content Creation",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "The image is a photograph shot on 35mm colour negative film, grainy throughout with slightly soft corners, taken from a standing vantage point at the edge of a snow-covered valley floor, level with the animals in the last hour of daylight. The sun is just clearing the ridge at the left and coming in almost horizontally across the snow, throwing very long blue shadows toward the camera. The brightest highlights bloom and halate outward with a soft warm fringe, and the grain is coarsest in the midtones.\n\nA herd of about thirty deer stands in the snow of a wide valley floor at dawn, some grazing, most with their heads up and facing the same way. Every animal is made of folded paper at full life size: heavy cream-coloured stock, each body built from flat planes meeting along sharp creases, the legs four narrow folded prisms, the heads simple wedges with the antlers folded from the same continuous sheet and standing as flat branching planes rather than round tines. The folding is precise and the crease lines are crisp. Because the bodies are flat-planed, each animal catches the low sun differently: the planes facing the sun are bright cream, the planes turned away are a clean pale blue, so the herd reads as a scatter of hard-edged light and shadow shapes across the snow rather than as soft rounded bodies. The paper is behaving as paper: several animals have softened and gone limp where the snow has wetted their lower legs and the fibres have swollen and darkened, one has a crease that has torn slightly at the shoulder and gapes open, another has blown over onto its side and lies with one flank crumpled; the hooves make no print in the snow but the flat lower edges of the legs have cut narrow slots into the crust, and each animal casts a long hard-edged shadow with the same faceted silhouette as its body. There is no text of any kind anywhere in the frame."
  }),
  showcase({
    id: "gallery-03-one-orange",
    titleEn: "Giant Vintage Orange Press",
    titleZh: "巨型复古铁制榨汁机",
    tagEn: "Deadpan Editorial · 3:2",
    tagZh: "荒诞商业摄影 · 3:2",
    captionEn: "Towering cast-iron mechanical press squeezing a single halved orange into one stemmed glass.",
    captionZh: "庞大铸铁机械榨汁机只压半颗橙子，反差构图与几何阴影层次干净。",
    category: "Product Design",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "A deadpan editorial photograph of a sidewalk orange-juice stall built around an enormous vintage mechanical fruit press. Its heavy iron frame towers over the vendor, yet the pressing plate bears down on just one halved orange inside a small food-safe tray. A narrow stream of juice runs into a single delicate stemmed glass beneath the spout. The vendor stands to the side turning a long handwheel, with a crate of oranges by one foot. Bright midday sun strikes the vendor’s cheek, forearm and faded shirt shoulder, washing away their finest detail. The press casts a dense geometric shadow across the paving, and its worn metal reflects muted street colors. Leave generous blank wall around the machine to emphasize the disproportion."
  }),
  showcase({
    id: "gallery-06-interpreter-booth",
    titleEn: "1970s Interpreter Booth",
    titleZh: "1970 年代同传译员间",
    tagEn: "Period Thriller Still · 3:2",
    tagZh: "复古悬疑电影帧 · 3:2",
    captionEn: "Warm tungsten desk lamp, realistic glass reflection, and organic 35mm release-print grain.",
    captionZh: "钨丝台灯暖光、玻璃微反射与胶片颗粒高度统一，还原 70 年代质感。",
    category: "Games & Film",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "A live-action 1970s political thriller film still inside a narrow simultaneous-interpretation booth, photographed close beside the interpreter's seated shoulder. A woman wearing large beige headphones has stopped midway through a handwritten line, pencil still against the paper, and looks down through the booth glass toward a delegate below. Her other hand steadies the microphone's flexible neck. Only a soft portion of the conference hall appears beyond the glass, with a faint reflection of her desk lamp superimposed on it; her face remains the principal readable shape. The booth contains a plain analog channel selector, a water glass and one folded cardigan, with enough clear desk for her notes. A shaded tungsten lamp lights the lower cheek, fingers and blouse cuff, letting the brightest paper and forehead reflection lose detail; the far side of her face and skirt receive dim greenish conference spill. The reflection follows the angle of the glass and never becomes a second, equally distinct portrait.\n\nPhotograph as a slightly underexposed 35mm negative brought up in a period release print, with pronounced, irregular grain with subtle clumping visible through skin midtones and continuing across fabric and surroundings. Restrained color, dusty shadow tones, low shadow contrast, slight print-density variation across people and surroundings and faint halation around practical lights give the entire photograph a stronger photochemical character; focus holds on the people with gentle falloff into the background."
  }),
  showcase({
    id: "gallery-05-kitchen-base",
    titleEn: "Morning Sun Top-Floor Kitchen",
    titleZh: "晨光顶楼厨房与狸花猫",
    tagEn: "Architectural Interior · 3:2",
    tagZh: "自然光室内摄影 · 3:2",
    captionEn: "Lived-in marble table, green-and-cream tile, low-angle morning sun, and sleeping windowsill cat.",
    captionZh: "低角度清晨日光穿过窗户，真实生活痕迹与留白构图克制自然。",
    category: "Architecture Scenes",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "A wide interior photograph of a small top-floor kitchen in the early morning, seen from the doorway at standing height. A tall window on the left wall looks onto a lemon tree and a tiled roof below. The floor is worn green-and-cream tile, there's a marble-topped table with one red chair and one bentwood chair, open shelves with plain dishes and glasses, a small stove, and a tabby cat asleep on the windowsill.\n\nFirst sun comes through the window at a low angle, so the table's edge and the cat's back are bright enough to lose detail while the shelves stay in cool shadow. Nothing is arranged for the camera: a cup sits where someone left it, a cloth hangs over a chair back. The right third of the frame is a plain limewashed wall with nothing on it. It's an ordinary lived-in room, not a styled one, in restrained color with film grain. No people, no text, no labels on anything."
  }),
  showcase({
    id: "gallery-02-uyuni",
    titleEn: "Salar de Uyuni Salt Mirror",
    titleZh: "乌尤尼盐湖天空之镜",
    tagEn: "Minimalist Landscape · 4:3",
    tagZh: "极简风光摄影 · 4:3",
    captionEn: "Thin wet-season water sheet reflecting late-afternoon clouds with subtle boot ripples.",
    captionZh: "雨季浅水镜面与靴边微漪，克制色调展现宏大留白尺度。",
    category: "Culture & Tourism",
    aspectRatio: "4:3",
    width: 1400,
    height: 1050,
    prompt:
      "A minimalist landscape photograph from the surface of Bolivia’s Salar de Uyuni during the wet season, camera at standing height with a normal lens. A low late-afternoon sun sits outside the frame, lighting scattered small clouds over the broad salt flat.\n\nA shallow sheet of water covers the level salt surface and reflects the sky, with a thin distant horizon and faint low mountains. Two tiny travelers stand well off center, their reflections extending below them and leaving most of the frame open.\n\nThe water is only a few centimeters deep; slight ripples around the travelers’ boots break their reflections. Faint submerged salt texture appears in the nearest foreground where the viewing angle permits it. The sky reflection grows less clear where a small breeze crosses the surface.\n\nKeep the horizon level and the mountains low and distant. The figures stand naturally on the ground, with no levitation or impossible perspective trick.\n\nPale warm cloud edges, cool blue-grey water and spacious tonal gradients. The beauty comes from the real shallow-water mirror and immense scale, not oversaturated sunset color."
  }),
  showcase({
    id: "gallery-07-dakar-tailor",
    titleEn: "Dakar Tailoring Studio",
    titleZh: "达喀尔裁缝工坊午后",
    tagEn: "Documentary Portrait · 3:2",
    tagZh: "纪实人像摄影 · 3:2",
    captionEn: "Natural window light across hands, rust fabric, and a mechanical sewing machine.",
    captionZh: "午后侧窗光勾勒双手与铁锈红布料纹理，纪实氛围真实细腻。",
    category: "Daily Life",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "A horizontal 3:2 working-life photograph taken from the end of a cutting table in a Dakar tailoring room, looking toward an adult woman seated at a mechanical sewing machine beside a tall open window. She looks down at the seam, guiding a rust-colored length of fabric with both hands on either side of the presser foot, her elbows naturally bent and the remaining fabric supported by the tabletop. Afternoon sun enters at an angle and strikes the window-side cheek, the backs of her hands and the shoulder of her pale blouse. Small bright skin areas and the sunlit blouse edge lose fine detail; the deepest folds beneath her sleeve and in the cloth hanging below the table lose texture. The unlit side stays warm and dim from reflected room light. The machine's painted metal catches a faint window reflection, and stacked folded cloth occupies one corner rather than the whole background. Frame a broad, quiet stretch of tabletop in the foreground, with only the nearby seam and hands receiving clear detail at this distance."
  }),
  showcase({
    id: "gallery-10-drydock-crown",
    titleEn: "Kaiju Over the Drydock",
    titleZh: "干船坞晨雾巨兽降临",
    tagEn: "Blockbuster VFX Still · 3:2",
    tagZh: "怪兽大片电影帧 · 3:2",
    captionEn: "Towering creature scaling a drydock wall with crisp scale cues, water curtains, and morning harbor haze.",
    captionZh: "以吊车和渡轮护栏做尺度参照，瀑布水流与晨曦雾气冲击力十足。",
    category: "Games & Film",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "An original live-action giant-monster blockbuster film still, viewed from the passenger deck of a moored ferry across a working drydock. An immense creature hauls its chest over the dock wall, its broad, split-anvil skull and two backward-sloping shoulder shields clearly outlined against the morning sky. Four blunt forelimbs brace beneath its chest; the nearest palm crushes a line of maintenance sheds while its lower body remains submerged. Water falls from channels between the shoulder shields, striking the dock floor in separate white curtains. A stranded mobile crane reaches only to its wrist. Low sunlight grazes the creature's pale mineral-stained hide and the ferry railing, with cooler harbor light underneath; wet highlights lose detail while the shaded dock retains large, legible shapes. The massive head occupies the upper middle of the frame, surrounded by quiet sky.\n\nPhotograph as a slightly underexposed 35mm negative brought up in a period release print, with pronounced, irregular grain with subtle clumping visible through skin midtones and continuing across fabric and surroundings. Restrained color, dusty shadow tones, low shadow contrast, slight print-density variation across people and surroundings and faint halation around practical lights give the entire photograph a stronger photochemical character; focus holds on the creature's skull, planted forelimbs and drydock wall with gentle falloff across the farther harbor."
  }),
  showcase({
    id: "gallery-09-longji-terraces",
    titleEn: "Longji Rice Terraces in Mist",
    titleZh: "广西龙脊梯田晨雾",
    tagEn: "Travel Photography · 4:3",
    tagZh: "旅行风光摄影 · 4:3",
    captionEn: "Flooded spring terraces curving down hillside contours under pearl-grey morning mist.",
    captionZh: "春灌水田依山势层层延展，水光、绿埂与薄雾交织出东方山水层次。",
    category: "Culture & Tourism",
    aspectRatio: "4:3",
    width: 1400,
    height: 1050,
    prompt:
      "A beautiful travel landscape photograph from a footpath above the Longji rice terraces in Guangxi, China, during the late-spring flooding season. A moderately long lens layers the cultivated slopes under soft early-morning light; look obliquely across the terraces rather than straight down.\n\nIrregular ribbons of water-filled rice terraces follow the steep rounded hills, their narrow earth walls curving around the contours. A few dark timber village roofs nestle low on the slope. The nearest paddies occupy the foreground while successive hills recede into pale morning mist.\n\nEach nearly level water surface reflects a slightly different patch of pale sky because of the viewing angle and surrounding banks. Damp earth walls have rough edges and small grass tufts. Distant slopes lose contrast through humid air.\n\nA tiny farmer on a terrace path provides scale without becoming the subject. Retain the organic irregularity of cultivated land, including muddy patches and uneven water levels.\n\nPearl-grey water, fresh green edges and dark wet earth. Build the beauty from flowing contours and layered depth, with delicate highlights and natural photographic detail."
  }),
  showcase({
    id: "gallery-04-deadvlei",
    titleEn: "Deadvlei Camelthorn at Sunrise",
    titleZh: "纳米比亚死亡谷日出",
    tagEn: "Desert Landscape · 4:3",
    tagZh: "荒漠日出风光 · 4:3",
    captionEn: "Cracked pale clay pan, dark dead trees, and red-orange dune shadow geometry.",
    captionZh: "龟裂干涸盐地、漆黑枯树与赤红沙丘明暗交界，极简张力拉满。",
    category: "Culture & Tourism",
    aspectRatio: "4:3",
    width: 1400,
    height: 1050,
    prompt:
      "A desert landscape photograph at Deadvlei in Namibia, taken near ground level with a normal lens shortly after sunrise. Frame two dark dead camelthorn trees asymmetrically against a large red-orange dune, with the pale clay pan across the foreground.\n\nThe trees have dry twisted trunks and bare branching silhouettes. The nearest dune fills much of the background, one face catching warm sunlight and another remaining in clean deep shade. Keep the scale vast and the arrangement irregular.\n\nThe clay pan shows polygonal cracks and scattered small ridges. The tree bases meet the dry ground with hard contact shadows. Fine wind-drawn lines are visible on a nearby part of the dune and disappear with distance.\n\nA few much smaller dead trees recede across the pan, establishing depth. No lush vegetation, water or extra mountains interrupt the spare location.\n\nWarm dune color, pale mineral ground and dark wood with carefully held highlights. Compose through negative space and the contrast between angular branches and the smooth dune slope."
  }),
  showcase({
    id: "gallery-08-wrong-platform",
    titleEn: "Autumn Rural Railway Platform",
    titleZh: "深秋乡村站台归客",
    tagEn: "Period Cinema Still · 3:2",
    tagZh: "年代电影剧照 · 3:2",
    captionEn: "Overcast autumn platform, quiet negative space, and subtle photochemical film tones.",
    captionZh: "阴天冷调与大面积留白站台，人物神情克制富有故事感。",
    category: "Games & Film",
    aspectRatio: "3:2",
    width: 1400,
    height: 933,
    prompt:
      "A live-action wartime homecoming-drama film still on a small rural railway platform in late autumn, taken from beside a stationary carriage door. A young soldier with a soft kit bag has stepped down and stopped, reading the station board beyond the frame. The porter farther along continues dragging a loaded handcart away, unaware of his hesitation. The bag rests on the platform between the soldier's boots, one shoulder still lifted by the strap; the carriage step and platform edge clearly establish how he arrived. Keep a broad stretch of empty platform between the two men and only a muted field beyond the fence. Low cloud produces soft cool light on the soldier's cheek, hand and heavy coat, with slight brighter edges from the open sky; his cap shades his eyes and the coat's folds lose detail. A pale carriage window reflects the same sky. Damp wool and painted wood retain modest, distance-appropriate texture, without every seam announcing itself.\n\nPhotograph as a slightly underexposed 35mm negative brought up in a period release print, with pronounced, irregular grain with subtle clumping visible through skin midtones and continuing across fabric and surroundings. Restrained color, dusty shadow tones, low shadow contrast, slight print-density variation across people and surroundings and faint halation around practical lights give the entire photograph a stronger photochemical character; focus holds on the people with gentle falloff into the background."
  }),
  showcase({
    id: "gallery-11-vermont-foliage",
    titleEn: "Vermont Peak October Foliage",
    titleZh: "佛蒙特十月红叶丘陵",
    tagEn: "Telephoto Landscape · 4:3",
    tagZh: "长焦秋色风光 · 4:3",
    captionEn: "Layered maple hills, valley morning mist, and natural highlight rolloff without HDR halos.",
    captionZh: "中长焦压缩起伏红叶山丘与晨雾红谷仓，色彩克制无廉价 HDR 感。",
    category: "Culture & Tourism",
    aspectRatio: "4:3",
    width: 1400,
    height: 1050,
    prompt:
      "A beautiful landscape photograph from a quiet hillside overlook in rural Vermont during peak October foliage. Use a moderately long lens to layer successive rolling hills, rather than an ultra-wide view. The lower two thirds of the horizontal frame are land, with a narrow band of pale morning sky. Early sunlight reaches the upper slopes from the left while thin valley mist remains below.\n\nRounded hills are covered with a varied mosaic of sugar maples, yellow birches and dark green conifers: scarlet and burnt-orange crowns interspersed with warm gold and evergreen. A small white farmhouse and weathered red barn sit beside a curved meadow at the foot of the nearest hill. A narrow country road bends through the trees and disappears, giving scale without dominating the landscape.\n\nThe nearest tree crowns are individually resolved, with sunlit tops and cooler shaded gaps. Successive ridges lose contrast and become slightly bluer with atmospheric distance. Wisps of mist collect in low hollows, leaving the higher slopes clear. Fence posts along the pasture diminish consistently in size, and the barn casts a long soft-edged morning shadow across damp grass.\n\nA few fading brown trees and irregular patches of bare branches keep the woodland natural. The meadow is muted green rather than electric lime. No towering alpine peaks: these are the soft, inhabited hills of Vermont.\n\nBuild the beauty from rolling layers, restrained autumn color and the small farm nestled in the landscape. Clear photographic detail with gentle atmospheric falloff, natural highlight rolloff and no exaggerated HDR halos or uniform candy-colored canopy."
  })
];

export const MUSE_IMAGE_2_GALLERY_ITEMS: GalleryItem[] = MUSE_IMAGE_2_SHOWCASE_ITEMS.map((item) => ({
  id: `muse-image-2-${item.id}`,
  title: item.titleEn,
  category: item.category,
  imageUrl: item.imageUrl,
  thumbnailUrl: null,
  prompt: item.prompt,
  model: "Meta Muse Image 2",
  authorName: "Meta AI Research",
  authorHandle: null,
  sourcePlatform: "Meta AI",
  sourceUrl: "https://research.meta.ai/blog/muse-video2-and-image2",
  aspectRatio: item.aspectRatio,
  width: item.width,
  height: item.height,
  isFeatured: true,
  publishedAt: "2026-12-16",
  createdAt: "2026-12-16"
}));
