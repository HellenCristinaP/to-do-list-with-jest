"use server";
import NovaTarefa from "@/components/form/novaTarefa";
import List from "@/components/list/list";
import axios from "axios";
import type { Data } from "@/utils/types";

export default async function Page() {
  let tasks: Data[] = [];

  try {
    const response = await axios.get<Data[]>(
      `${process.env.NEXT_PUBLIC_URL_API}/`
    );
    tasks = response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log("STATUS:", error.response?.status);
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">✓</span>
          <span>Organize seu dia, sem estresse</span>
        </div>
        <span className="topbar-caption">ORGANIZAÇÃO PESSOAL</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">UM DIA DE CADA VEZ</p>
        <h1 id="page-title">Seja bem-vindo ao To-Do List com Jest</h1>
        <p className="intro-copy">
          Organize suas prioridades e acompanhe o que precisa ser feito.
        </p>
      </section>

      <div className="workspace">
        <NovaTarefa />
        <List list={tasks} />
      </div>
    </main>
  );
}