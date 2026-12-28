import { useTranslation } from "react-i18next";
import { Text } from "atoms";
import { Container } from "../Container/Container";
import { CardBox } from "../Card/Card";

export const Footer = () => {
  const { t } = useTranslation();
  return (
    <Container>
      <CardBox>
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4 xl:gap-16 h-fit ">
          <div className="grid gap-4">
            <Text className="title-l" text={t("contact")} />
            <Text className="paragraph-m" text={t("contact_text")} />
            <Text
              className="paragraph-xs uppercase"
              text={`Copyrights by Panie Kolego Projekt ${new Date().getFullYear()}`}
            />
          </div>
          <div className="grid">
            <Text className="paragraph-m" text="adres email" />
            <a
              className="paragraph-s xl:paragraph-xl uppercase"
              href="mailto:erykrozdolski@gmail.com"
            >
              erykrozdolski@gmail.com
            </a>
            <Text className="paragraph-m" text="numer telefonu" />
            <a
              className="paragraph-s xl:paragraph-xl uppercase"
              href="tel:+486641993740"
            >
              +48 664 1993 740
            </a>
          </div>
        </div>
      </CardBox>
    </Container>
  );
};
