import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/site/CollectionPage";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/utilitarios")({ head: () => pageMeta("Utilitários", "Suportes de celular, organizadores de cabos e objetos para o dia a dia na PRimtZ."), component: () => <CollectionPage slug="utilitarios" /> });