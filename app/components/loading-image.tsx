"use client";

import NextImage, { type ImageProps } from "next/image";

export default function LoadingImage({ src, onLoad, onError, ...props }: ImageProps) {
  const source = typeof src === "string" ? src : ("default" in src ? src.default.src : src.src);
  return (
    <NextImage key={source} src={src} {...props} data-image-pending=""
      onLoad={event => {
        event.currentTarget.removeAttribute("data-image-pending");
        onLoad?.(event);
      }}
      onError={event => {
        event.currentTarget.removeAttribute("data-image-pending");
        onError?.(event);
      }}
    />
  );
}
