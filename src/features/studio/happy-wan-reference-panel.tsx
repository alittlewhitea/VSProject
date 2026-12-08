"use client";

import { useState } from "react";
import {
  HAPPY_WAN_AUDIO_BYTES,
  HAPPY_WAN_AUDIO_LIMIT,
  HAPPY_WAN_IMAGE_LIMIT,
  HAPPY_WAN_VIDEO_LIMIT
} from "../../lib/happy-wan";
import { parseReferenceMediaUrls } from "../../lib/seedance-flash";
import { StudioImagePreview, StudioImageUpload } from "./studio-image-upload";
import { StudioReferenceFileUpload, type ReferenceMediaUpload } from "./studio-reference-file-upload";
import styles from "./studio-video-reference-panel.module.css";

type Translate = (key: string, values?: Record<string, string | number | null | undefined>) => string;

export function HappyWanReferencePanel({
  videoUrls,
  audioUrls,
  images,
  onVideoUrlsChange,
  onAudioUrlsChange,
  onFiles,
  onRemove,
  onFileError,
  onMediaUpload,
  authenticated,
  translate: t
}: {
  videoUrls: string;
  audioUrls: string;
  images: string[];
  onVideoUrlsChange: (value: string) => void;
  onAudioUrlsChange: (value: string) => void;
  onFiles: (files: FileList | null) => Promise<void>;
  onRemove: (index: number) => void;
  onFileError: () => void;
  onMediaUpload?: ReferenceMediaUpload;
  authenticated: boolean;
  translate: Translate;
}) {
  const id = "studio-happy-wan-reference";
  const [reading, setReading] = useState(false);
  const videoCount = parseReferenceMediaUrls(videoUrls).length;
  const audioCount = parseReferenceMediaUrls(audioUrls).length;

  async function upload(files: FileList | null) {
    if (reading || !files?.length) return;
    setReading(true);
    try {
      await onFiles(files);
    } catch {
      onFileError();
    } finally {
      setReading(false);
    }
  }

  return (
    <section data-happy-wan-references className={styles.panel} aria-label={t("studio.happyWan.references")}>
      <h3>{t("studio.happyWan.references")}</h3>
      <div className={styles.slotsGrid}>
        <div className={styles.slotCard}>
          <label className={`${styles.label} ${styles.mediaLabel}`} htmlFor={`${id}-images`}>
            <span className={styles.slotTitle}>{t("studio.seedance.images")}</span>
            <small>
              {images.length}/{HAPPY_WAN_IMAGE_LIMIT}
            </small>
          </label>
          {images.length ? (
            <div className={styles.previews}>
              {images.map((url, index) => {
                const name = `@Image${index + 1}`;
                return (
                  <StudioImagePreview
                    key={`${url}-${index}`}
                    src={url}
                    alt={name}
                    caption={name}
                    index={index}
                    disabled={reading}
                    removeLabel={`${t("studio.action.clear")} ${name}`}
                    onRemove={() => onRemove(index)}
                  />
                );
              })}
            </div>
          ) : null}
          <div className={styles.uploadArea}>
            <StudioImageUpload
              compact={images.length > 0}
              disabled={reading || images.length >= HAPPY_WAN_IMAGE_LIMIT}
              onFiles={upload}
              inputProps={{ id: `${id}-images`, accept: "image/jpeg,image/png,image/webp", multiple: true }}
              label={t(
                reading
                  ? "studio.references.reading"
                  : images.length
                    ? "studio.references.addMore"
                    : "studio.references.upload"
              )}
              hint={t("studio.seedance.imageHint")}
            />
          </div>
        </div>
        <div className={styles.slotCard}>
          <label className={`${styles.label} ${styles.mediaLabel}`} htmlFor={`${id}-videos`}>
            <span className={styles.slotTitle}>{t("studio.referenceMedia.title.video")}</span>
            <small>
              {videoCount}/{HAPPY_WAN_VIDEO_LIMIT}
            </small>
          </label>
          <StudioReferenceFileUpload
            id={`${id}-videos`}
            kind="video"
            value={videoUrls}
            limit={HAPPY_WAN_VIDEO_LIMIT}
            authenticated={authenticated}
            translate={t}
            onUpload={onMediaUpload}
            onChange={onVideoUrlsChange}
          />
        </div>
        <div className={styles.slotCard}>
          <label className={`${styles.label} ${styles.mediaLabel}`} htmlFor={`${id}-audio`}>
            <span className={styles.slotTitle}>{t("studio.referenceMedia.title.audio")}</span>
            <small>
              {audioCount}/{HAPPY_WAN_AUDIO_LIMIT}
            </small>
          </label>
          <StudioReferenceFileUpload
            id={`${id}-audio`}
            kind="audio"
            value={audioUrls}
            limit={HAPPY_WAN_AUDIO_LIMIT}
            maxBytes={HAPPY_WAN_AUDIO_BYTES}
            extensions={["mp3", "wav"]}
            hintKey="studio.happyWan.audioHint"
            authenticated={authenticated}
            translate={t}
            onUpload={onMediaUpload}
            onChange={onAudioUrlsChange}
          />
        </div>
      </div>
      <details className={styles.mediaSpecs}>
        <summary>{t("studio.seedance.mediaSpecs")}</summary>
        <dl className={styles.mediaSpecList}>
          <div>
            <dt>{t("studio.referenceMedia.title.video")}</dt>
            <dd>{t("studio.happyWan.videoHint")}</dd>
          </div>
        </dl>
      </details>
    </section>
  );
}
