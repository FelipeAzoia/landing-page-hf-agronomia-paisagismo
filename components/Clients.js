import Image from "next/image";

const clients = [
  { name: "PwC", logo: "/client-pwc.png" },
  { name: "Correcta Alimentos", logo: "/client-correcta.png" },
  { name: "Instituto Tomie Ohtake", logo: "/client-tomie-ohtake.png" },
  { name: "Construtora Dias Righi", logo: "/client-dias-righi.png" },
  { name: "Cushman & Wakefield", logo: "/client-cushman-wakefield.png" },
];

export default function Clients() {
  const loopedClients = [...clients, ...clients];

  return (
    <div className="pt-16 pb-8 overflow-hidden">
      <p className="text-center text-green-medium text-sm font-semibold tracking-wider mb-2">
        EMPRESAS QUE CONFIAM NO NOSSO TRABALHO
      </p>
      <h2 className="text-center font-serif text-3xl mb-12">
        Nossos <em className="italic font-normal">clientes</em>
      </h2>

      <div className="relative w-full">
        <div className="flex w-max animate-scroll">
          {loopedClients.map((client, i) => (
            <div
              key={i}
              className="flex items-center justify-center w-48 h-20 mx-8 shrink-0 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={140}
                height={60}
                className="object-contain max-h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}