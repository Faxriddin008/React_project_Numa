// src/pages/WomenCheckup18_50.jsx
import React from 'react';

const WomenCheckup18_50 = () => {
  return (
    <section className="max-w-4xl mx-auto pt-20 px-4">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 text-center">Ayollar uchun check-up (18–50 yosh)</h1>

      <img
        src="https://static.tildacdn.one/tild3432-3631-4635-b363-303566386431/oie_yll4U1UsMeMb.jpg"
        alt="Ayollar check-up"
        className="w-full max-w-lg mx-auto mb-8 rounded-xl shadow-md"
      />

      <p className="text-lg text-gray-700 mb-6 text-justify">
        Ushbu kompleks ko‘rik sog‘lig‘i haqida to‘liq tasavvurga ega bo‘lish imkonini beradi.
        Bizning mutaxassislarimiz 18–50 yoshdagi ayollar uchun maxsus ishlab chiqilgan tekshiruvlarni taklif etadi.
      </p>

      <ul className="list-disc pl-6 text-gray-800 space-y-2 text-base mb-6">
        <li>🔬 Umumiy qon tahlili</li>
        <li>🧪 Biokimyoviy tahlillar</li>
        <li>🦠 Gormonlar tahlili</li>
        <li>🩻 UZI (ko‘krak, qalqonsimon bez, jigar)</li>
        <li>👩‍⚕️ Ginekolog ko‘rigi</li>
        <li>🔍 EKG va terapevt ko‘rigi</li>
      </ul>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md mb-6">
        <p className="text-blue-800 font-medium">Narxi: <span className="text-2xl font-bold">950,000 so‘m</span></p>
      </div>

      <a
        href="tel:+998901234567"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        📞 Ro‘yxatdan o‘tish
      </a>
    </section>
  );
};

export default WomenCheckup18_50;
