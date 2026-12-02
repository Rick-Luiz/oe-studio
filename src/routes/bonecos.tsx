import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/site/CollectionPage";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/bonecos")({ head: () => pageMeta("Bonecos e action figures", "Bonecos de torcedores, action figures e personagens sob encomenda na PRimtZ."), component: () => <CollectionPage slug="bonecos" /> });