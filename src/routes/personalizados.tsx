import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/site/CollectionPage";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/personalizados")({ head: () => pageMeta("Encomendas personalizadas", "Brindes com logo, lembrancinhas de aniversário e miniaturas de pessoas sob encomenda na PRimtZ."), component: () => <CollectionPage slug="personalizados" /> });