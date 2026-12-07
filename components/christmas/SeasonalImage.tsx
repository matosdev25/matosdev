import { getImageProps, type ImageProps } from "next/image";

type Props = Omit<ImageProps, "priority" | "placeholder">;

export function SeasonalImage(options: Props) {
  const { props: { alt, ...props } } = getImageProps(options);
  // eslint-disable-next-line @next/next/no-img-element -- Next.js generates the responsive sources on the server.
  return <img alt={alt} {...props} />;
}
