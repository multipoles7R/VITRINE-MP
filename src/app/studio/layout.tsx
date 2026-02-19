// Layout isolé pour le studio — pas de Header/Footer/padding du layout global
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
