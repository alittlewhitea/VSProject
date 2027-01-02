"use client";

import { useState } from "react";
import { KLING_45_IMAGE_LIMIT } from "../../lib/kling-45";
import { StudioImagePreview, StudioImageUpload } from "./studio-image-upload";
import styles from "./studio-video-reference-panel.module.css";

type Translate = (key: string, values?: Record<string, string | number | null | undefined>) => string;

export function Kling45ReferencePanel({
  images,
  onFiles,
  onRemove,
  onFileError,
  translate: t
}: {
  images: string[];
  onFiles: (files: FileList | null) => Promise<void>;
  onRemove: (index: number) => void;
  onFileError: () => void;
  translate: Translate;
}) {
  const id = "studio-kling-45-reference";
  const [reading, setReading] = useState(false);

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
    <section data-kling-45-references className={styles.panel} aria-label={t("studio.kling45.references")}>
      <h3>{t("studio.kling45.references")}</h3>
      <div className={styles.slotCard}>
        <label className={`${styles.label} ${styles.mediaLabel}`} htmlFor={`${id}-images`}>
          <span className={styles.slotTitle}>{t("studio.seedance.images")}</span>
          <small>
            {images.length}/{KLING_45_IMAGE_LIMIT}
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
            disabled={reading || images.length >= KLING_45_IMAGE_LIMIT}
            onFiles={upload}
            inputProps={{ id: `${id}-images`, accept: "image/jpeg,image/png,image/webp", multiple: true }}
            label={t(
              reading
                ? "studio.references.reading"
                : images.length
                  ? "studio.references.addMore"
                  : "studio.references.upload"
            )}
            hint={t("studio.kling45.imageHint")}
          />
        </div>
      </div>
    </section>
  );
}
