import { ButtonLink, Container } from "@/components/ui";

/** Closing call to action used at the bottom of marketing pages. */
export default function GetAppCta({
  title = "Get the app and take your money with you.",
  body = "Free to download for iPhone and Android. Set up in a few minutes.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="rounded-[2rem] bg-brand-deep px-6 py-14 text-center text-paper sm:px-12 sm:py-20">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-paper/80 text-pretty">
            {body}
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/app" variant="bright" size="lg" prefetch={false}>
              Get the app
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
