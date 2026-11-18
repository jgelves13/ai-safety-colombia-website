import { redirect } from "next/navigation";

/* Los proyectos viven en la primera pestaña de la página del evento, como en
   el Defensive Acceleration Hackathon. Esta ruta solo lleva hasta ahí. */
export default function ProyectosPage() {
  redirect("/pt/aiincidentresponsesprint#proyectos");
}
