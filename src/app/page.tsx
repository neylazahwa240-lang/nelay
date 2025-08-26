"use client";
import Image from "next/image";
import { Code, Laptop, Smartphone, Mail, Github } from "lucide-react"; 
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-8">

      <section className="mb-12 max-w-2xl w-full">
  <h1 className="text-3xl font-bold text-center text-purple-700 mb-8">
    Biodata Neyla
  </h1>
  </section>
      
      {/* Profil */}
      <section className="text-center mb-12">
        <Image
          src="/lala.jpg"
          alt="Foto Profil"
          width={300}
          height={300}
          className="rounded-full border-4 border-purple-500 shadow-lg"
        />
      </section>

      {/* Informasi Diri */}
<section className="mb-12 max-w-2xl text-center">
  <h2 className="text-2xl font-semibold text-purple-600 mb-6">Perkenalan singkat</h2>
  <div className="bg-white shadow rounded-xl p-6 text-left">
    <ul className="space-y-3 text-gray-900">
      <li><span className="font-semibold">Nama:</span> Neyla Rofiana Zahwa</li>
      <li><span className="font-semibold">Kelas:</span> XI RPL A</li>
      <li><span className="font-semibold">Sekolah:</span> SMKN 8 MALANG</li>
      <li><span className="font-semibold">Tanggal Lahir:</span> 30-12-2008</li>
      <li><span className="font-semibold">Jenis Kelamin:</span> Perempuan</li>
      <li><span className="font-semibold">Hobi:</span> Mendengarkan musik</li>
      <li><span className="font-semibold">Lagu Kesukaan:</span> Rapuh</li>
    </ul>
  </div>
</section>

      {/* Skill */}
      <section className="mb-12 w-full max-w-3xl">
        <h2 className="text-2xl font-semibold mb-6 text-purple-600">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center">
          
          {/* Skill 1 */}
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow">
            <Code size={40} className="text-purple-500" />
            <p className="mt-2 font-medium">JavaScript</p>
          </div>

          {/* Skill 2 */}
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow">
            <Laptop size={40} className="text-purple-500" />
            <p className="mt-2 font-medium">Next.js</p>
          </div>

          {/* Skill 3 */}
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow">
            <Smartphone size={40} className="text-purple-500" />
            <p className="mt-2 font-medium">Responsive Design</p>
          </div>

          {/* Skill 4 */}
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow">
            <Code size={40} className="text-purple-500" />
            <p className="mt-2 font-medium">HTML & CSS</p>
          </div>

          {/* Skill 5 */}
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow">
            <Github size={40} className="text-purple-500" />
            <p className="mt-2 font-medium">GitHub</p>
          </div>

        </div>
      </section>

      {/* Projects */}
  <h1 className="text-3xl font-bold text-center text-purple-700 mb-8">
    Project
  </h1>
      <section className="mb-12 w-full max-w-4xl">
        <h2 className="text-2xl font-semibold mb-6 text-purple-600">Gerakan Muda Mudi</h2>
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Project 1 */}
          <div className="bg-white p-6 rounded-xl shadow">
            <Image
              src="/panitia.jpg"
              alt="Project 1"
              width={300}
              height={250}
              className="rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold">Panitia Lomba</h3>
            <p className="text-gray-600 mt-2">
              Kegiatan lomba agustusan dan pembagian hadiah
            </p>
          </div>

          {/* Project 2 */}
          <div className="bg-white p-6 rounded-xl shadow">
            <Image
              src="/grebeg suro.jpg"
              alt="Project 2"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold">Grebeg suro</h3>
            <p className="text-gray-600 mt-2">
              Kegiatan grebeg suro bersih desa
            </p>
          </div>

        </div>
      </section>

      {/* Kontak */}
      <section className="text-center mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-purple-600">Contact</h2>
        <div className="flex justify-center gap-6">
          <a
            href="https://www.instagram.com/nelllaayyy/"
            target="_blank"
            className="flex items-center gap-2 text-gray-700 hover:text-purple-600"
          >
            <FaInstagram size={20} /> Instagram
          </a>
         <a
            href="mailto:neylazahwa240@gmail.com"
            className="flex items-center gap-2 text-gray-700 hover:text-purple-600"
          >
            <Mail size={20} /> neylazahwa240@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}
