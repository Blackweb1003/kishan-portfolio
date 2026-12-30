import { getImageProps } from "next/image";

type ProjectScreenshotProps = {
  src: `/projects/${string}`;
  alt: string;
  sizes: string;
  className?: string;
};

export function ProjectScreenshot(image: ProjectScreenshotProps) {
  const { props } = getImageProps({ ...image, fill: true });

  // eslint-disable-next-line @next/next/no-img-element -- Next supplies the optimized srcSet without a client component.
  return <img {...props} />;
}
