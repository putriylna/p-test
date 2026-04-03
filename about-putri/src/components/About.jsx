import React from "react";
import profile from "../assets/nailong.jpeg"; // sesuaikan path gambarnya

export default function About() {
  return (
    <div
      className="max-w-screen-lg py-68 flex flex-col mx-auto md:flex-row items-center gap-24 align-items-center "
      id="about"
    >
      {/* TEXT */}
      <div className="flex-1">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-heading md:text-5xl lg:text-6xl animate-bounce">
          Hello my name is <span className="underline underline-offset-3 decoration-8 decoration-yellow-400">
            Putri Yuliana Rahmawati
          </span>
        </h1>

        <p className="text-lg font-normal text-body lg:text-xl">
          I am a student at SMK Negeri 1 Tengaran majoring in software engineering.
          My hobbies are watching anime and reading fantasy genre books 😎.
        </p>
      </div>

      {/* IMAGE */}
      <div className="flex-shrink-0">
        <img
          src={profile}
          alt="Putri Yuliana Rahmawati"
          className="w-80 h-80 md:w-48 md:h-48 rounded-full object-cover border-4 border-yellow-400 shadow-lg"
        />
      </div>
    </div>
  );
}
