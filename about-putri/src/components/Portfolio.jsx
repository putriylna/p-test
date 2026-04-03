import React, { useState } from "react";

export default function Portfolio() {
  const [projects] = useState([
    {
      id: 1,
      title: "Website Company Profile",
      description: "Company profile website using React & Tailwind",
      image: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg",
    },
    {
      id: 2,
      title: "E-Commerce App",
      description: "Online shop with modern UI",
      image: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg",
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "Personal portfolio website",
      image: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg",
    },
    {
      id: 4,
      title: "Landing Page",
      description: "Marketing landing page",
      image: "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg",
    },
  ]);

  return (
    <section className="bg-neutral-secondary-soft py-16" id="portfolio">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-heading">
            My Portfolio
          </h2>
          <p className="mt-3 text-body">
            Some projects that I have worked on
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:1200px]">
          {projects.map((project) => (
            <div
              key={project.id}
              className="
                bg-white border border-default rounded-xl shadow-md
                transition-all duration-500 ease-out
                transform-gpu
                hover:-translate-y-3
                hover:rotate-x-6 hover:rotate-y-6
                hover:shadow-2xl
              "
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="rounded-t-xl w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-5">
                <h3 className="mb-2 text-xl font-semibold text-heading">
                  {project.title}
                </h3>
                <p className="mb-4 text-body text-sm">
                  {project.description}
                </p>

                <a
                  href="#"
                  className="inline-flex items-center text-sm font-medium text-fg-brand hover:underline"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
