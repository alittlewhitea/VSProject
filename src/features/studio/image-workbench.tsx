import { defaultLocale, type Locale } from "../../i18n/routing";
import { trackEvent } from "../../lib/analytics";
import Link from "./studio-link";
import { StudioComposerPrompt } from "./studio-composer-controls";
import { StudioImageReferencePanel } from "./studio-image-reference-panel";
import { getStarterPrompts } from "./studio-starter-prompts";

type Translate = (
  key: string,
  values?: Record<string, string | number | null | undefined>
) => string;

type ImageWorkbenchWorkflow = "text-to-image" | "image-to-image" | "enhance-cleanup" | "background-remove";

type ImageWorkbenchProps = {
  locale?: Locale;
  workflow: ImageWorkbenchWorkflow;
  prompt: string;
  referenceImagesText: string;
  referenceImageUrls: string[];
  templateReferenceUrl?: string | null;
  isPromptlessWorkflow: boolean;
  outputFormat: string;
  templatesUrl: string;
  translate: Translate;
  onPromptChange: (value: string) => void;
  onImprovePrompt: () => void;
  onReferenceImagesTextChange: (value: string) => void;
  onReferenceFiles: (files: FileList | null) => Promise<void>;
  onReferenceClear: () => void;
  onReferenceRemove: (index: number) => void;
  onFileError: () => void;
};

export function ImageWorkbench({
  locale = defaultLocale,
  workflow,
  prompt,
  referenceImagesText,
  referenceImageUrls,
  templateReferenceUrl,
  isPromptlessWorkflow,
  outputFormat,
  templatesUrl,
  translate,
  onPromptChange,
  onImprovePrompt,
  onReferenceImagesTextChange,
  onReferenceFiles,
  onReferenceClear,
  onReferenceRemove,
  onFileError
}: ImageWorkbenchProps) {
  void outputFormat;
  const isImageToImage = workflow === "image-to-image";
  const isEnhance = workflow === "enhance-cleanup";
  const showStarterChips = workflow === "text-to-image" && !prompt.trim();
  const starterPrompts = showStarterChips ? getStarterPrompts(locale, "image") : null;

  return <div className="df-image-editor">
    {!isPromptlessWorkflow ? <StudioComposerPrompt
      label={translate(isImageToImage ? "studio.imageImage.editPrompt" : "studio.textImage.yourPrompt")}
      prompt={prompt}
      placeholder={translate(isImageToImage ? "studio.imageImage.placeholder" : "studio.textImage.placeholder")}
      translate={translate}
      onChange={onPromptChange}
      embeddedFooter={starterPrompts ? (
        <div
          data-starter-prompt-chips="image"
          className="df-starter-prompt-tray"
        >
          <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-[var(--studio-muted)]">
            {starterPrompts.tryPrefix}
          </span>
          {starterPrompts.items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onPromptChange(item.prompt);
                trackEvent("studio_starter_prompt_clicked", { mode: "image", id: item.id });
              }}
              className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--studio-border)] bg-[var(--studio-panel)] px-2.5 text-[11.5px] font-medium text-[var(--studio-text)] transition hover:border-[var(--studio-accent-border)] hover:text-[var(--studio-accent)]"
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : undefined}
    >
      <div className="df-composer-prompt-actions">
        {!isImageToImage ? <button type="button" onClick={onImprovePrompt}>{translate("studio.textImage.improve")}</button> : null}
        <button type="button" disabled={!prompt.length} onClick={()=>onPromptChange("")}>{translate("studio.action.clear")}</button>
        {!isImageToImage ? <Link href={templatesUrl}>{translate("studio.textImage.templates")}</Link> : null}
      </div>
    </StudioComposerPrompt> : null}
    {workflow !== "text-to-image" ? <StudioImageReferencePanel
      referenceImagesText={referenceImagesText} referenceImageUrls={referenceImageUrls}
      templateReferenceUrl={isImageToImage ? templateReferenceUrl : null}
      hintKey={isImageToImage ? undefined : isEnhance ? "studio.utilityImage.enhanceReferenceHint" : "studio.utilityImage.backgroundReferenceHint"}
      multiple={!isPromptlessWorkflow}
      translate={translate} onTextChange={onReferenceImagesTextChange} onFiles={onReferenceFiles}
      onRemove={onReferenceRemove} onClear={onReferenceClear} onError={onFileError}
    /> : null}
  </div>;
}
