import { Text } from "atoms";
import { twMerge } from "tailwind-merge";
import { CardBoxProps, CardProps } from "./types";

export const CardBox = ({ className, style, children }: CardBoxProps) => (
  <div
    className={twMerge(
      "grid gap-2 p-4 xl:p-6 border rounded-md shadow-md",
      className,
    )}
    style={style}
  >
    {children}
  </div>
);

export const Card = ({ title, description, className, style }: CardProps) => (
  <CardBox className={className} style={style}>
    <Text className="title-m" text={title} />
    <Text className="paragraph-m" text={description} />
  </CardBox>
);
