"use client"

import { useState } from "react"
import { Link } from "react-router"
import Header from "../components/Header"

const NewsPage = () => {
  const [activeCategory, setActiveCategory] = useState("all")

  // Sample news data
  const newsItems = [
    {
      id: 1,
      title: "Texnikumda yangi o'quv yili boshlandi",
      date: "2023-09-05",
      category: "events",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary:
        "Texnikumda 2023-2024 o'quv yili tantanali ravishda ochildi. Birinchi kurs talabalari uchun maxsus tadbir o'tkazildi.",
      content:
        "Texnikumda 2023-2024 o'quv yili tantanali ravishda ochildi. Birinchi kurs talabalari uchun maxsus tadbir o'tkazildi. Tadbirda texnikum direktori va o'qituvchilar jamoasi ishtirok etdi. Yangi o'quv yilida talabalar uchun qo'shimcha imkoniyatlar yaratildi.",
    },
    {
      id: 2,
      title: "IT sohasida yangi hamkorlik shartnomasi imzolandi",
      date: "2023-08-20",
      category: "partnerships",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary:
        "Texnikum va IT Park o'rtasida hamkorlik shartnomasi imzolandi. Ushbu shartnoma doirasida talabalar amaliyot o'tash imkoniyatiga ega bo'ladi.",
      content:
        "Texnikum va IT Park o'rtasida hamkorlik shartnomasi imzolandi. Ushbu shartnoma doirasida talabalar amaliyot o'tash imkoniyatiga ega bo'ladi. Hamkorlik doirasida IT Park mutaxassislari tomonidan master-klasslar tashkil etiladi.",
    },
    {
      id: 3,
      title: "Dasturlash bo'yicha respublika olimpiadasi g'oliblari aniqlandi",
      date: "2023-07-15",
      category: "competitions",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary:
        "Respublika miqyosida o'tkazilgan dasturlash olimpiadasida texnikum talabalari faxrli o'rinlarni egalladi.",
      content:
        "Respublika miqyosida o'tkazilgan dasturlash olimpiadasida texnikum talabalari faxrli o'rinlarni egalladi. Olimpiada ishtirokchilari algoritmik masalalarni yechish bo'yicha o'z bilimlarini namoyish etishdi. G'oliblar qimmatbaho sovg'alar bilan taqdirlanishdi.",
    },
    {
      id: 4,
      title: "Yangi o'quv dasturi ishlab chiqildi",
      date: "2023-06-30",
      category: "education",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary: "Texnikumda kompyuter injiniringi yo'nalishi uchun yangilangan o'quv dasturi ishlab chiqildi.",
      content:
        "Texnikumda kompyuter injiniringi yo'nalishi uchun yangilangan o'quv dasturi ishlab chiqildi. Yangi dastur zamonaviy IT tendensiyalarini hisobga olgan holda tuzildi. O'quv dasturiga sun'iy intellekt va mashinali o'rganish bo'yicha yangi fanlar kiritildi.",
    },
    {
      id: 5,
      title: "Xalqaro konferensiyada ishtirok etish",
      date: "2023-06-10",
      category: "events",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary: "Texnikum o'qituvchilari xalqaro IT konferensiyasida o'z ma'ruzalari bilan ishtirok etishdi.",
      content:
        "Texnikum o'qituvchilari xalqaro IT konferensiyasida o'z ma'ruzalari bilan ishtirok etishdi. Konferensiya doirasida zamonaviy texnologiyalar va ta'lim metodikalari muhokama qilindi. O'qituvchilar o'z tajribalarini xorijiy hamkasblari bilan almashish imkoniyatiga ega bo'lishdi.",
    },
    {
      id: 6,
      title: "Yangi kompyuter laboratoriyasi ochildi",
      date: "2023-05-20",
      category: "infrastructure",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary: "Texnikumda zamonaviy kompyuterlar bilan jihozlangan yangi laboratoriya ochildi.",
      content:
        "Texnikumda zamonaviy kompyuterlar bilan jihozlangan yangi laboratoriya ochildi. Laboratoriya eng so'nggi rusumdagi kompyuterlar va dasturiy ta'minot bilan jihozlangan. Yangi laboratoriya talabalarga amaliy ko'nikmalarni rivojlantirish imkonini beradi.",
    },
    {
      id: 7,
      title: "IT kompaniyalar bilan uchrashuv o'tkazildi",
      date: "2023-05-05",
      category: "partnerships",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary: "Texnikumda yetakchi IT kompaniyalar vakillari bilan uchrashuv tashkil etildi.",
      content:
        "Texnikumda yetakchi IT kompaniyalar vakillari bilan uchrashuv tashkil etildi. Uchrashuv davomida bitiruvchilarni ishga joylashish imkoniyatlari muhokama qilindi. Kompaniya vakillari talabalar uchun stajrovka dasturlarini taqdim etishdi.",
    },
    {
      id: 8,
      title: "Dasturlash bo'yicha qo'shimcha kurslar tashkil etildi",
      date: "2023-04-15",
      category: "education",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULOTEKjuYssxhhbt0NBn1q8pq5N6k2H_zZg&s",
      summary: "Texnikumda talabalar uchun Python va JavaScript bo'yicha qo'shimcha kurslar tashkil etildi.",
      content:
        "Texnikumda talabalar uchun Python va JavaScript bo'yicha qo'shimcha kurslar tashkil etildi. Kurslar tajribali o'qituvchilar tomonidan o'tiladi. Kurslarni muvaffaqiyatli tugatgan talabalarga sertifikatlar topshiriladi.",
    },
  ]

  // Filter news by category
  const filteredNews =
    activeCategory === "all" ? newsItems : newsItems.filter((item) => item.category === activeCategory)

  // Format date to more readable format
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString("uz-UZ", options)
  }

  // Categories for filter
  const categories = [
    { id: "all", name: "Barcha yangiliklar" },
    { id: "events", name: "Tadbirlar" },
    { id: "education", name: "Ta'lim" },
    { id: "partnerships", name: "Hamkorlik" },
    { id: "competitions", name: "Musobaqalar" },
    { id: "infrastructure", name: "Infratuzilma" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-md border border-blue-50 p-6 mb-8">
            <h1 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Texnikum yangiliklari
            </h1>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* News grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {filteredNews.map((news) => (
                <div
                  key={news.id}
                  className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <img  src={news.image || "/placeholder.svg"} alt={news.title} className="w-full  h-48 object-content" />
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-500">{formatDate(news.date)}</span>
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                        {categories.find((c) => c.id === news.category)?.name || news.category}
                      </span>
                    </div>
                    <h2 className="text-xl font-semibold mb-2">{news.title}</h2>
                    <p className="text-gray-600 mb-4">{news.summary}</p>
                    <button className="text-blue-600 hover:underline flex items-center gap-1">
                      Batafsil o'qish
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty state */}
            {filteredNews.length === 0 && (
              <div className="text-center py-12">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto text-gray-400 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
                <h3 className="text-lg font-medium text-gray-900">Bu toifada yangiliklar topilmadi</h3>
                <p className="text-gray-500 mt-2">Iltimos, boshqa toifani tanlang yoki keyinroq qayta tekshiring.</p>
              </div>
            )}
          </div>

          <div className="flex justify-center mt-8">
            <Link
              to="/"
              className="bg-white text-blue-600 border border-blue-200 font-semibold py-3 px-6 rounded-full shadow-sm hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
                  clipRule="evenodd"
                />
              </svg>
              Bosh sahifaga qaytish
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-gray-50 border-t border-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-8 h-8 rounded-lg flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium">Texnikum © {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default NewsPage
