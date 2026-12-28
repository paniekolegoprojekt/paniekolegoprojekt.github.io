import { Page } from "@/ui/organisms/Page/Page";
import { Container } from "@/ui/molecules/Container/Container";
import { Card } from "@/ui/molecules/Card/Card";

export const HomePage = () => {
  return (
    <main className="bg-ui-polar lg:gap-4 gap-0 transition-all animate-fadeIn">
      <Page>
        <Container>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-4">Tworze</div>
            <div className="grid gap-4">
              <Card
                title="Strony internetowe"
                description="Tworzenie nowoczesnych stron internetowych"
              />
              <Card
                title="Aplikacje mobilne"
                description="Tworzenie nowoczesnych aplikacji mobilnych"
              />
              <Card
                title="Aplikacje mobilne"
                description="Tworzenie nowoczesnych aplikacji mobilnych"
              />
            </div>
          </div>
        </Container>
      </Page>
    </main>
  );
};
