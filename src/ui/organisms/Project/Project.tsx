import React, { lazy } from "react";
const Carousel = lazy(() => import("@/ui/molecules/Carousel/Carousel"));
const Media = lazy(() => import("@/ui/molecules/Media/Media"));
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@radix-ui/react-accordion";
import parse from "html-react-parser";
import ArrowDownCircleIcon from "@heroicons/react/16/solid/ArrowDownCircleIcon";
import { Text } from "atoms";
import { twMerge } from "tailwind-merge";
import { t } from "i18next";
import { ProjectComponentProps } from "./types";
import { SuspenseLoader } from "molecules";

export const Project = ({
  name,
  className,
  tags,
  date,
  bgColor,
  color,
  assets,
}: ProjectComponentProps) => (
  <AccordionItem key={name} className={className ?? ""} value={name}>
    <AccordionTrigger
      style={{ borderColor: color }}
      onClick={(event) => {
        const trigger = event.currentTarget;
        setTimeout(() => {
          trigger.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 310);
      }}
      className="xl:hover:bg-[--section-color] xl:hover:text-white ease-in-out transition-all group flex p-3 xl:px-3 xl:py-4 rounded-md border-2 w-full justify-between data-[state=open]:bg-[--section-color] data-[state=open]:text-white data-[state=open]:rounded-b-none items-center"
    >
      <div className="flex gap-3 items-center">
        <Text
          text={name}
          className="title-xs xl:title-s uppercase group-data-[state=open]:text-white text-[#333] xl:group-hover:text-white transition-all ease-in-out"
        />
        <Text
          text={String(tags?.[0])}
          className="uppercase hidden xl:block label-s xl:label-m transition-all group-data-[state=open]:text-white ease-in-out text-[--section-color] xl:group-hover:text-white"
        />
      </div>
      <div className="flex gap-3">
        <Text
          text={String(date)}
          className="label-s xl:label-m whitespace-nowrap"
        />
        <ArrowDownCircleIcon className="h-5" />
      </div>
    </AccordionTrigger>

    <AccordionContent
      className="bg-ui-light-grey border-2 data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown overflow-hidden"
      id={`${name}-content`}
      style={
        { "--carousel-bg": bgColor, borderColor: color } as React.CSSProperties
      }
    >
      <SuspenseLoader>
        <Carousel
          className={twMerge(
            "w-full bg-[--carousel-bg] h-auto carousel-box aspect-square",
            !bgColor && "bg-white",
          )}
        >
          {assets?.map((url) => (
            <div
              className="aspect-square h-fit media-box content-center"
              key={url}
            >
              <SuspenseLoader>
                <Media url={url} />
              </SuspenseLoader>
            </div>
          ))}
        </Carousel>
      </SuspenseLoader>
      <div className="p-4 xl:p-8 pt-6 grid xl:gap-4">
        <div className="grid gap-6">
          <div className="inline-flex gap-2">
            <Text text={`${name}`} className="title-m uppercase leading-none" />
            <Text
              text={`/ ${date}`}
              className="title-m uppercase leading-none font-normal"
            />
          </div>
          <div className="paragraph-l text-ui-dark">{parse(t(name))}</div>
          <div className="flex gap-2">
            {tags?.map((tag) => (
              <Text
                key={tag}
                className="uppercase paragraph-s font-bold"
                text={`${tag} `}
              />
            ))}
          </div>
        </div>
      </div>
    </AccordionContent>
  </AccordionItem>
);
