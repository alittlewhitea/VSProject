"use client";

import { useState } from "react";
import {
  MUSE_VIDEO_2_AUDIO_BYTES,
  MUSE_VIDEO_2_AUDIO_LIMIT,
  MUSE_VIDEO_2_IMAGE_LIMIT
} from "../../lib/muse-video";
import { parseReferenceMediaUrls } from "../../lib/seedance-flash";
import { StudioImagePreview, StudioImageUpload } from "./studio-image-upload";
import { StudioReferenceFileUpload, type ReferenceMediaUpload } from "./studio-reference-file-upload";
import styles from "./studio-video-reference-panel.module.css";

type Translate = (key: string, values?: Record<string, string | number | null | undefined>) => string;

export function MuseVideoReferencePanel({
  audioUrls,
  images,
  onAudioUrlsChange,
  onFiles,
  onRemove,
  onFileError,
  onMediaUpload,
  authenticated,
  translate: t
}: {
  audioUrls: string;
  images: string[];
  onAudioUrlsChange: (value: string) => void;
  onFiles: (files: FileList | null) => Promise<void>;
  onRemove: (index: number) => void;
  onFileError: () => void;
  onMediaUpload?: ReferenceMediaUpload;
  authenticated: boolean;
  translate: Translate;
}) {
  const id = "studio-muse-video-2-reference";
  const [reading, setReading] = useState(false);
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
    <section data-muse-video-2-references className={styles.panel} aria-label={t("studio.museVideo2.references")}>
      <h3>{t("studio.museVideo2.references")}</h3>
      <div className={styles.slotsGrid}>
        <div className={styles.slotCard}>
          <label className={`${styles.label} ${styles.mediaLabel}`} htmlFor={`${id}-images`}>
            <span className={styles.slotTitle}>{t("studio.seedance.images")}</span>
            <small>
              {images.length}/{MUSE_VIDEO_2_IMAGE_LIMIT}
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
              disabled={reading || images.length >= MUSE_VIDEO_2_IMAGE_LIMIT}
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
          <label className={`${styles.label} ${styles.mediaLabel}`} htmlFor={`${id}-audio`}>
            <span className={styles.slotTitle}>{t("studio.referenceMedia.title.audio")}</span>
            <small>
              {audioCount}/{MUSE_VIDEO_2_AUDIO_LIMIT}
            </small>
          </label>
          <StudioReferenceFileUpload
            id={`${id}-audio`}
            kind="audio"
            value={audioUrls}
            limit={MUSE_VIDEO_2_AUDIO_LIMIT}
            maxBytes={MUSE_VIDEO_2_AUDIO_BYTES}
            extensions={["mp3", "wav"]}
            hintKey="studio.museVideo2.audioHint"
            authenticated={authenticated}
            translate={t}
            onUpload={onMediaUpload}
            onChange={onAudioUrlsChange}
          />
        </div>
      </div>
    </section>
  );
}
