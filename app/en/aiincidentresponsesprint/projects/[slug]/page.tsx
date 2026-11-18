import { PaginaProyectoPasado, metadatosDe, parametrosDe, type PropsProyecto } from "@/components/proyecto-pasado";

export const dynamicParams = false;

export function generateStaticParams() {
  return parametrosDe("sprint");
}

export function generateMetadata(props: PropsProyecto) {
  return metadatosDe("sprint", "en", props);
}

export default function Page(props: PropsProyecto) {
  return <PaginaProyectoPasado clave="sprint" lang="en" params={props.params} />;
}
