import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-oe.jpg";

export const Route = createFileRoute("/sobre")({
  head: () => ({ meta: [
    { title: "Sobre a PRimtZ — Nossa marca" },
    { name: "description", content: "Conheça a PRimtZ: decoração, acessórios e presentes com personalidade." },
    { property: "og:title", content: "Sobre a PRimtZ — Nossa marca" },
    { property: "og:description", content: "Ideias que ganham forma em objetos para o seu dia a dia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Sobre,
});
function Sobre() {
  return <>
    <section className="container-oe py-12 md:py-16">
      <p className="eyebrow">Nossa marca</p>
      <h1 className="mt-4 text-4xl md:text-5xl">PRimtZ</h1>
      <p className="mt-5 max-w-2xl text-xl text-muted-foreground">Objetos que combinam com você. Ideias que fazem parte do seu dia.</p>
      <img src={hero} alt="Decoração, dragão articulado e organizador de mesa" className="mt-10 aspect-[16/9] w-full rounded-md object-cover" />
    </section>
    <section className="container-oe grid gap-8 pb-12 md:grid-cols-2">
      <h2 className="max-w-lg text-3xl">Personalidade nos pequenos detalhes.</h2>
      <div className="space-y-5 text-muted-foreground"><p>A PRimtZ reúne decoração, organização, acessórios e presentes personalizados. Peças para dar um toque diferente à casa, deixar a mesa em ordem ou surpreender alguém.</p><p>Escolha seu produto, confira as cores disponíveis e compre com segurança pelo site. Para uma ideia sob medida, nosso atendimento está no WhatsApp.</p><Link to="/produtos" search={{}} className="btn-oe">Conhecer os produtos</Link></div>
    </section>
  </>;
}
