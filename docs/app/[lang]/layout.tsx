import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Banner, Head, Search } from "nextra/components";
import { notFound } from "next/navigation";
import { getPageMap } from "nextra/page-map";
import { Footer, LastUpdated, Layout, Navbar } from "nextra-theme-docs";
import "nextra-theme-docs/style.css";

import { getDictionary, locales } from "../../lib/dictionaries";

export const metadata: Metadata = {
  title: {
    default: "Potter DB: Docs",
    template: "%s - Potter DB: Docs",
  },
  description: "Documentation for Potter DB",
  openGraph: { title: "Potter DB: Docs" },
  icons: { icon: "/favicon.ico" },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!(locales as readonly string[]).includes(lang)) notFound();
  const dictionary = getDictionary(lang);
  const pageMap = await getPageMap(`/${lang}`);

  return (
    <html lang={lang} dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          banner={
            <Banner storageKey="hacktoberfest-2023">
              <a href="https://github.com/danielschuster-muc/potter-db" target="_blank">
                🎉 Participate in Hacktoberfest 2023 by contributing to Potter DB →
              </a>
            </Banner>
          }
          navbar={
            <Navbar
              logo={<span>Potter DB: Docs</span>}
              projectLink="https://github.com/danielschuster-muc/potter-db"
            />
          }
          footer={<Footer>Copyright © Potter DB {new Date().getFullYear()}</Footer>}
          search={
            <Search
              placeholder={dictionary.searchPlaceholder}
              loading={dictionary.searchLoading}
              emptyResult={dictionary.searchEmpty}
            />
          }
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/danielschuster-muc/potter-db/tree/master/docs"
          editLink={dictionary.editLink}
          feedback={{ content: dictionary.feedback, labels: "documentation" }}
          lastUpdated={<LastUpdated locale={lang}>{dictionary.lastUpdated}</LastUpdated>}
          i18n={[
            { locale: "en", name: "English" },
            { locale: "fr", name: "Français" },
            { locale: "es", name: "Español" },
            { locale: "sk", name: "Slovenčina" },
            { locale: "de", name: "Deutsch" },
          ]}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          themeSwitch={dictionary.themeSwitch}
          toc={{ float: true, title: dictionary.tocTitle }}>
          {children}
        </Layout>
      </body>
    </html>
  );
}
