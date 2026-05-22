"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [shows, setShows] = useState<any[]>(() => {

    if (typeof window !== "undefined") {

      const savedShows = localStorage.getItem("shows");

      return savedShows ? JSON.parse(savedShows) : [];
    }

    return [];
  });

  const [city, setCity] = useState("");
  const [venue, setVenue] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {

    localStorage.setItem("shows", JSON.stringify(shows));

  }, [shows]);

  const addShow = () => {

    if (!city || !venue || !contact || !phone) {
      return;
    }

    const newShow = {
      city,
      venue,
      contact,
      phone,

      completed: false,

      driverDone: false,
      soundcheckDone: false,
      riderDone: false,
      filmmakerDone: false,

      driverMessage:
        `Hola ${contact}! Nos podés enviar los datos del chofer por favor? y la información de quién busca a Martín por el aeropuerto y se encarga de los traslados`,

      soundcheckMessage:
        `Hola ${contact}! Está confirmado el soundcheck? A qué hora podría ser?`,

      riderMessage:
        `Hola ${contact}, queríamos verificar el setup de cabina. Está todo OK?`,

      filmmakerMessage:
        `Hola ${contact}, me podrías pasar el contacto de la persona que hará el contenido de la fiesta así charlamos algunas cositas para que salga de la mejor manera?`,
    };

    setShows([...shows, newShow]);

    setCity("");
    setVenue("");
    setContact("");
    setPhone("");
  };

  const sendWhatsApp = (
    phone: string,
    message: string
  ) => {

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  const markAsDone = (
    index: number,
    field: string
  ) => {

    const updatedShows = [...shows];

    updatedShows[index][field] = true;

    setShows(updatedShows);
  };

  const completeShow = (index: number) => {

    const updatedShows = [...shows];

    updatedShows[index].completed = true;

    setShows(updatedShows);
  };

  const deleteShow = (index: number) => {

    const updatedShows = shows.filter((_, i) => i !== index);

    setShows(updatedShows);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white p-6">

      <div className="max-w-2xl mx-auto">

        <h1 className="text-5xl font-bold mb-8 tracking-tight">
          Brigado Tour Manager
        </h1>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl mb-8 space-y-4 shadow-2xl">

          <input
            type="text"
            placeholder="Ciudad"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-white/30 transition-all"
          />

          <input
            type="text"
            placeholder="Venue"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-white/30 transition-all"
          />

          <input
            type="text"
            placeholder="Nombre del promotor"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-white/30 transition-all"
          />

          <input
            type="text"
            placeholder="WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-white/30 transition-all"
          />

          <button
            onClick={addShow}
            className="w-full bg-white text-black p-4 rounded-2xl font-bold hover:scale-[1.02] transition-all"
          >
            Agregar Show
          </button>

        </div>

        <div className="space-y-6">

          {shows.map((show, index) => (

            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl"
            >

              <div className="flex items-center justify-between">

                <div>
                  <h2 className="text-3xl font-semibold tracking-tight">
                    {show.city}
                  </h2>

                  <p className="text-zinc-400 mt-1">
                    {show.venue}
                  </p>

                  <p className="text-zinc-500 text-sm mt-2">
                    Promotor: {show.contact}
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  {show.completed && (
                    <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-2xl border border-green-500/20">
                      READY
                    </div>
                  )}

                  <button
                    onClick={() => deleteShow(index)}
                    className="bg-red-500/20 text-red-400 px-4 py-2 rounded-2xl border border-red-500/20 hover:bg-red-500/30 transition-all"
                  >
                    Delete
                  </button>

                </div>

              </div>

              {!show.completed && (

                <div className="mt-6 space-y-4">

                  <button
                    onClick={() => {
                      sendWhatsApp(show.phone, show.driverMessage);
                      markAsDone(index, "driverDone");
                    }}
                    className="w-full bg-green-500/80 hover:bg-green-500 p-4 rounded-2xl flex justify-between items-center transition-all hover:scale-[1.01]"
                  >
                    <span>Confirmar Driver</span>

                    <span className="text-xl">
                      {show.driverDone ? "✅" : "🟥"}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      sendWhatsApp(show.phone, show.soundcheckMessage);
                      markAsDone(index, "soundcheckDone");
                    }}
                    className="w-full bg-blue-500/80 hover:bg-blue-500 p-4 rounded-2xl flex justify-between items-center transition-all hover:scale-[1.01]"
                  >
                    <span>Confirmar Soundcheck</span>

                    <span className="text-xl">
                      {show.soundcheckDone ? "✅" : "🟥"}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      sendWhatsApp(show.phone, show.riderMessage);
                      markAsDone(index, "riderDone");
                    }}
                    className="w-full bg-purple-500/80 hover:bg-purple-500 p-4 rounded-2xl flex justify-between items-center transition-all hover:scale-[1.01]"
                  >
                    <span>Confirmar Rider</span>

                    <span className="text-xl">
                      {show.riderDone ? "✅" : "🟥"}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      sendWhatsApp(show.phone, show.filmmakerMessage);
                      markAsDone(index, "filmmakerDone");
                    }}
                    className="w-full bg-orange-500/80 hover:bg-orange-500 p-4 rounded-2xl flex justify-between items-center transition-all hover:scale-[1.01]"
                  >
                    <span>Contactar Filmmaker</span>

                    <span className="text-xl">
                      {show.filmmakerDone ? "✅" : "🟥"}
                    </span>
                  </button>

                  <button
                    onClick={() => completeShow(index)}
                    className="w-full bg-white text-black p-4 rounded-2xl font-bold hover:scale-[1.02] transition-all mt-4"
                  >
                    TODO LISTO
                  </button>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}