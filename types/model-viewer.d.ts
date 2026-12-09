import type { DetailedHTMLProps, HTMLAttributes } from "react";

export interface ModelViewerElement extends HTMLElement {
  modelIsVisible?: boolean;
  canActivateAR?: boolean;
}

interface ModelViewerAttributes
  extends DetailedHTMLProps<HTMLAttributes<ModelViewerElement>, ModelViewerElement> {
  src?: string;
  poster?: string;
  alt?: string;
  "camera-controls"?: boolean;
  "auto-rotate"?: boolean;
  "touch-action"?: string;
  "interaction-prompt"?: "auto" | "none" | "when-focused";
  "interaction-prompt-threshold"?: string | number;
  "shadow-intensity"?: string | number;
  exposure?: string | number;
  "max-camera-orbit"?: string;
  "min-camera-orbit"?: string;
  loading?: "auto" | "lazy" | "eager";
  "disable-pan"?: boolean;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes;
    }
  }
}
