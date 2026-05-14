
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-5xl font-bold mb-4">Nestora</h1>
      <p className="text-xl mb-10">Find Your Perfect Space</p>

      <div className="grid md:grid-cols-3 gap-6">
        {["Buy", "Rent", "Hotels"].map((item) => (
          <div
            key={item}
            className="bg-slate-900 p-6 rounded-2xl shadow-lg"
          >
            <h2 className="text-2xl font-semibold">{item}</h2>
            <p className="mt-2 text-slate-300">
              Premium property listings for {item.toLowerCase()}.
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
