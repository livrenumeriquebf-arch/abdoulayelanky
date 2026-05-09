import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Abdoulaye Lankoandé — Spécialiste Engagement des Jeunes & Santé Communautaire' },
      {
        name: 'description',
        content:
          "Portfolio d'Abdoulaye Lankoandé, spécialiste en engagement des jeunes, santé communautaire, SSR/PF et communication sociale au Burkina Faso.",
      },
      { name: 'author', content: 'Abdoulaye Lankoandé' },
      { property: 'og:title', content: 'Abdoulaye Lankoandé — Spécialiste Engagement des Jeunes' },
      {
        property: 'og:description',
        content:
          "Spécialiste en engagement des jeunes et amélioration de l'accès aux services de santé communautaire au Burkina Faso.",
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
