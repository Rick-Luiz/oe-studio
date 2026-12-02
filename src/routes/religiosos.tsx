import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/site/CollectionPage";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/religiosos")({ head: () => pageMeta("Itens religiosos", "Imagens de santos e peças de devoção sob consulta na PRimtZ."), component: () => <CollectionPage slug="religiosos" /> });