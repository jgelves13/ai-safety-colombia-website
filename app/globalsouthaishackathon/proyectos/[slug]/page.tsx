import { PaginaProyectoPasado, metadatosDe, parametrosDe, type PropsProyecto } from "@/components/proyecto-pasado";

export const dynamicParams = false;

export function generateStaticParams() {
  return parametrosDe("gs");
}

export function generateMetadata(props: PropsProyecto) {
  return metadatosDe("gs", "es", props);
}

export default function Page(props: PropsProyecto) {
  return <PaginaProyectoPasado clave="gs" lang="es" params={props.params} />;
}
