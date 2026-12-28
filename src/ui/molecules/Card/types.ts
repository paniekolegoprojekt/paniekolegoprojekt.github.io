import { ComponentType } from "@/ui/types";

export type CardProps = {
  title: React.ReactNode;
  description: React.ReactNode;
} & ComponentType;

export type CardBoxProps = {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};
