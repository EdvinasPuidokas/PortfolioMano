export default function About() {
  return (
    <div className="text-white flex justify-center">

      <div className="bg-[#2b2d31] border border-[#1e1f22] rounded-xl p-6 w-full max-w-xl">

        <h1 className="text-2xl font-bold">About</h1>

        <p className="text-gray-300 mt-3">
          Esu Edvinas Puidokas, mokausi Klaipėdos technologijų mokymo centre 
          pagal JavaScript programuotojo specialybę.
        </p>

        <p className="text-gray-300 mt-3">
          Šis portfolio projektas skirtas parodyti mano gebėjimus dirbant su React, 
          Node.js ir duomenų bazėmis. Čia galite peržiūrėti mano sukurtus projektus.
        </p>

        <p className="text-gray-300 mt-3">
          Siekiu toliau tobulėti programavimo srityje ir įgyti realios darbo patirties.
        </p>

        <div className="mt-4 border-t border-[#1e1f22] pt-3 text-sm text-gray-400">
          <p>Email: edvinaskestas1478@gmail.com</p>
          <p>Telefonas: +37000000000</p>
        </div>

      </div>

    </div>
  );
}