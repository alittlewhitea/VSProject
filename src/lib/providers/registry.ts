import {
  HAPPY_WAN_IMAGE_LIMIT,
  HAPPY_WAN_PROVIDER,
  buildHappyWanInput,
  happyWanDuration,
  happyWanEndpoint,
  happyWanError,
  happyWanResolution
} from "../happy-wan";
import {
  KLING_45_IMAGE_LIMIT,
  KLING_45_PROVIDER,
  buildKling45Input,
  kling45Duration,
  kling45Endpoint,
  kling45Error,
  kling45Resolution
} from "../kling-45";
import {
  MUSE_IMAGE_2_IMAGE_LIMIT,
  MUSE_IMAGE_2_PROVIDER,
  buildMuseImage2Input,
  museImage2Endpoint,
  museImage2Error,
  museImage2NumImages,
  museImage2OutputFormat
} from "../muse-image";
import {
  MUSE_VIDEO_2_IMAGE_LIMIT,
  MUSE_VIDEO_2_PROVIDER,
  buildMuseVideo2Input,
  museVideo2Duration,
  museVideo2Endpoint,
  museVideo2Error,
  museVideo2Resolution
} from "../muse-video";
import {
  SEEDANCE_FLASH_PROVIDER,
  buildSeedanceFlashInput,
  seedanceFlashDuration,
  seedanceFlashEndpoint,
  seedanceFlashError,
  seedanceFlashResolution
} from "../seedance-flash";
import {
  SEEDREAM_55_PROVIDER,
  buildSeedream55Input,
  seedream55Endpoint,
  seedream55Error
} from "../seedream-55";

export type ProviderAdapterRequest = {
  mode: "image" | "video" | "audio" | "avatar";
  provider: string;
  imageWorkflow?: string;
  videoWorkflow?: string;
  ratio: string;
  duration: string;
  prompt: string;
  resolution?: string;
  outputFormat?: string;
  numImages?: number;
  imageSize?: string;
  imageWidth?: number;
  imageHeight?: number;
  background?: string;
  generateAudio?: boolean;
  seed?: number;
  enableSafetyChecker?: boolean;
  imageUrls?: string[];
  videoUrls?: string[];
  audioUrls?: string[];
  seedanceTask?: string;
  bitrateMode?: string;
  codec?: string;
};

export type ProviderAdapter = {
  id: string;
  mode: "image" | "video";
  imageLimit: number;
  supportsReferenceToVideo: boolean;
  supportsReferenceAudio: boolean;
  usesWorkflowField: boolean;
  resolveEndpoint: (request: ProviderAdapterRequest, hasInputImages: boolean) => string;
  validate: (request: ProviderAdapterRequest) => string | null;
  normalize: (request: ProviderAdapterRequest) => void;
  buildInput: (request: ProviderAdapterRequest, prompt: string, endUserId?: string) => Record<string, unknown>;
  extraRequestSettings?: (request: ProviderAdapterRequest) => Record<string, unknown>;
};

const adapters: ProviderAdapter[] = [
  {
    id: MUSE_IMAGE_2_PROVIDER,
    mode: "image",
    imageLimit: MUSE_IMAGE_2_IMAGE_LIMIT,
    supportsReferenceToVideo: false,
    supportsReferenceAudio: false,
    usesWorkflowField: false,
    resolveEndpoint: (_request, hasInputImages) => museImage2Endpoint(hasInputImages),
    validate: (request) => museImage2Error(request),
    normalize: (request) => {
      request.numImages = museImage2NumImages(request.numImages);
      request.outputFormat = museImage2OutputFormat(request.outputFormat);
    },
    buildInput: (request, prompt) => buildMuseImage2Input(request, prompt)
  },
  {
    id: KLING_45_PROVIDER,
    mode: "video",
    imageLimit: KLING_45_IMAGE_LIMIT,
    supportsReferenceToVideo: true,
    supportsReferenceAudio: false,
    usesWorkflowField: true,
    resolveEndpoint: (request, hasInputImages) =>
      kling45Endpoint(request.videoWorkflow || (hasInputImages ? "image-to-video" : "text-to-video")),
    validate: (request) => kling45Error(request),
    normalize: (request) => {
      request.duration = `${kling45Duration(request.duration)}s`;
      request.resolution = kling45Resolution(request.resolution);
      request.generateAudio = true;
    },
    buildInput: (request, prompt) => buildKling45Input(request, prompt)
  },
  {
    id: MUSE_VIDEO_2_PROVIDER,
    mode: "video",
    imageLimit: MUSE_VIDEO_2_IMAGE_LIMIT,
    supportsReferenceToVideo: true,
    supportsReferenceAudio: true,
    usesWorkflowField: true,
    resolveEndpoint: (request, hasInputImages) =>
      museVideo2Endpoint(request.videoWorkflow || (hasInputImages ? "image-to-video" : "text-to-video")),
    validate: (request) => museVideo2Error(request),
    normalize: (request) => {
      request.duration = `${museVideo2Duration(request.duration)}s`;
      request.resolution = museVideo2Resolution(request.resolution);
      request.generateAudio = true;
    },
    buildInput: (request, prompt) => buildMuseVideo2Input(request, prompt),
    extraRequestSettings: (request) =>
      request.videoWorkflow === "reference-to-video"
        ? { audio_urls: request.audioUrls?.map((url) => url.trim()) || [] }
        : {}
  },
  {
    id: HAPPY_WAN_PROVIDER,
    mode: "video",
    imageLimit: HAPPY_WAN_IMAGE_LIMIT,
    supportsReferenceToVideo: true,
    supportsReferenceAudio: true,
    usesWorkflowField: true,
    resolveEndpoint: (request, hasInputImages) =>
      happyWanEndpoint(request.videoWorkflow || (hasInputImages ? "image-to-video" : "text-to-video")),
    validate: (request) => happyWanError(request),
    normalize: (request) => {
      const seconds = happyWanDuration(request.duration);
      request.duration = seconds === "auto" ? "auto" : `${seconds}s`;
      request.resolution = happyWanResolution(request.resolution);
      request.generateAudio ??= true;
    },
    buildInput: (request, prompt) => buildHappyWanInput(request, prompt),
    extraRequestSettings: (request) =>
      request.videoWorkflow === "reference-to-video"
        ? { audio_urls: request.audioUrls?.map((url) => url.trim()) || [] }
        : {}
  },
  {
    id: SEEDANCE_FLASH_PROVIDER,
    mode: "video",
    imageLimit: 14,
    supportsReferenceToVideo: true,
    supportsReferenceAudio: true,
    usesWorkflowField: true,
    resolveEndpoint: (request, hasInputImages) =>
      seedanceFlashEndpoint(request.videoWorkflow || (hasInputImages ? "image-to-video" : "text-to-video")),
    validate: (request) => seedanceFlashError(request),
    normalize: (request) => {
      const seconds =
        request.videoWorkflow === "reference-to-video" && request.seedanceTask === "editing"
          ? "auto"
          : seedanceFlashDuration(request.duration);
      request.duration = seconds === "auto" ? "auto" : `${seconds}s`;
      request.resolution = seedanceFlashResolution(request.resolution);
      if (
        request.videoWorkflow === "image-to-video" ||
        (request.videoWorkflow === "reference-to-video" && ["editing", "extension"].includes(request.seedanceTask || ""))
      ) {
        request.ratio = "auto";
      }
      request.generateAudio ??= true;
    },
    buildInput: (request, prompt, endUserId) => buildSeedanceFlashInput(request, prompt, endUserId),
    extraRequestSettings: (request) => ({
      audio_urls: request.audioUrls || [],
      seedance_task: request.seedanceTask || "reference",
      bitrate_mode: request.bitrateMode || "standard",
      codec: request.codec || "auto"
    })
  },
  {
    id: SEEDREAM_55_PROVIDER,
    mode: "image",
    imageLimit: 14,
    supportsReferenceToVideo: false,
    supportsReferenceAudio: false,
    usesWorkflowField: false,
    resolveEndpoint: (_request, hasInputImages) => seedream55Endpoint(hasInputImages),
    validate: (request) => seedream55Error(request),
    normalize: () => undefined,
    buildInput: (request, prompt) => buildSeedream55Input(request, prompt),
    extraRequestSettings: (request) => ({
      image_width: request.imageWidth ?? null,
      image_height: request.imageHeight ?? null,
      background: request.background || "auto"
    })
  }
];

const ADAPTER_MAP = new Map<string, ProviderAdapter>(adapters.map((adapter) => [adapter.id, adapter]));

export function getProviderAdapter(providerId: string): ProviderAdapter | null {
  return ADAPTER_MAP.get(providerId) ?? null;
}

export function listProviderAdapters(): readonly ProviderAdapter[] {
  return adapters;
}
