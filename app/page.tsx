
"use client";

import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* Navigation */}
      <nav className="relative container mx-auto p-6">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="pt-2">
            <img src="img/logo.svg" alt="Manage Logo" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-darkGrayishBlue">
              Pricing
            </a>
            <a href="#" className="hover:text-darkGrayishBlue">
              Product
            </a>
            <a href="#" className="hover:text-darkGrayishBlue">
              About Us
            </a>
            <a href="#" className="hover:text-darkGrayishBlue">
              Community
            </a>
          </div>

          {/* Desktop Button */}
          <a
            href="#"
            className="hidden md:block bg-brightRed p-3 px-6 text-white rounded-full hover:bg-brightRedLight"
          >
            Get Started
          </a>

          {/* Hamburger Button */}
          <button
            id="menu-btn"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="menu"
            className={`hamburger block md:hidden focus:outline-none ${
              isMenuOpen ? "open" : ""
            }`}
          >
            <span className="hamburger-top"></span>
            <span className="hamburger-middle"></span>
            <span className="hamburger-bottom"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="menu"
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } absolute z-50 flex-col items-center py-6 mt-10 space-y-6 font-bold bg-white drop-shadow-md left-6 right-6`}
        >
          <a
            href="#"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-darkGrayishBlue"
          >
            Pricing
          </a>

          <a
            href="#"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-darkGrayishBlue"
          >
            Product
          </a>

          <a
            href="#"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-darkGrayishBlue"
          >
            About Us
          </a>

          <a
            href="#"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-darkGrayishBlue"
          >
            Community
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero">
        <div className="container mx-auto mt-1 flex flex-col-reverse items-center justify-between space-y-10 px-6 md:flex-row md:space-y-0">

          <div className="flex flex-col space-y-8 md:w-1/2">
            <h1 className="max-w-md text-4xl font-bold text-center md:text-5xl md:text-left">
              Bring everyone together to build better products
            </h1>

            <p className="max-w-sm text-center text-darkGrayishBlue md:text-left">
              Manage makes it simple for software teams to plan day-to-day
              while keeping the large team goals in view.
            </p>

            <div className="flex justify-center md:justify-start">
              <a
                href="#"
                className="bg-brightRed p-3 px-6 text-white rounded-full hover:bg-brightRedLight"
              >
                Get Started
              </a>
            </div>
          </div>

          <div className="flex justify-center md:w-1/2">
            <img
              src="img/illustration-intro.svg"
              alt="Manage dashboard illustration"
              className="w-[70%]"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features">
        <div className="container mx-auto mt-12 flex flex-col space-y-6 px-4 md:flex-row md:space-y-0">

          {/* Features Introduction */}
          <div className="flex flex-col space-y-6 md:w-1/2">
            <h2 className="max-w-md text-3xl font-bold text-center md:text-left">
              What's different about Manage?
            </h2>

            <p className="text-darkGrayishBlue">
              Manage provides all the functionality your team needs, without
              the complexity. Our software is tailor-made for modern digital
              product teams.
            </p>
          </div>

          {/* Features List */}
          <div className="flex flex-col space-y-8 md:w-1/2">

            {/* Feature 1 */}
            <div className="flex flex-col space-y-3 md:flex-row md:space-x-6 md:space-y-0">

              <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
                <div className="flex items-center space-x-2">
                  <div className="rounded-full bg-brightRed px-4 py-2 text-white md:py-1">
                    01
                  </div>

                  <h3 className="py-2 text-base font-bold md:hidden">
                    Track company-wide progress
                  </h3>
                </div>
              </div>

              <div>
                <h3 className="hidden text-lg font-bold md:block">
                  Track company-wide progress
                </h3>

                <p className="text-darkGrayishBlue">
                  See how your day-to-day tasks fit into the wider vision.
                  Go from tracking progress at the milestone level all the
                  way down to the smallest details. Never lose sight of the
                  bigger picture again.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col space-y-3 md:flex-row md:space-x-6 md:space-y-0">

              <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
                <div className="flex items-center space-x-2">
                  <div className="rounded-full bg-brightRed px-4 py-2 text-white md:py-1">
                    02
                  </div>

                  <h3 className="py-2 text-base font-bold md:hidden">
                    Advanced built-in reports
                  </h3>
                </div>
              </div>

              <div>
                <h3 className="hidden text-lg font-bold md:block">
                  Advanced built-in reports
                </h3>

                <p className="text-darkGrayishBlue">
                  Set internal delivery estimates and track progress toward
                  company goals. Our customizable dashboard helps you build
                  the reports you need to keep key stakeholders informed.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col space-y-3 md:flex-row md:space-x-6 md:space-y-0">

              <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
                <div className="flex items-center space-x-2">
                  <div className="rounded-full bg-brightRed px-4 py-2 text-white md:py-1">
                    03
                  </div>

                  <h3 className="py-2 text-base font-bold md:hidden">
                    Everything you need in one place
                  </h3>
                </div>
              </div>

              <div>
                <h3 className="hidden text-lg font-bold md:block">
                  Everything you need in one place
                </h3>

                <p className="text-darkGrayishBlue">
                  Stop jumping from one service to another to communicate,
                  store files, track tasks and share documents. Manage offers
                  an all-in-one team productivity solution.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials">
        <div className="mx-auto mt-32 max-w-6xl px-5 text-center">

          <h2 className="mb-5 text-4xl font-bold">
            What they've said
          </h2>

          <div className="flex flex-col items-center space-y-6 md:flex-row md:space-x-5 md:space-y-0">

            {/* Testimonial 1 */}
            <div className="flex flex-col items-center space-y-6 rounded-lg bg-veryLightGray p-6">
              <img src="img/avatar-anisha.png" alt="Anisha Li" className="w-16" />

              <h5 className="text-lg font-bold">Anisha Li</h5>

              <p className="text-darkGrayishBlue">
                "Manage has supercharged our team's workflow. The ability
                to maintain visibility on larger milestones at all times
                keeps everyone motivated."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="flex flex-col items-center space-y-6 rounded-lg bg-veryLightGray p-6">
              <img src="img/avatar-ali.png" alt="Ali Bravo" className="w-16" />

              <h5 className="text-lg font-bold">Ali Bravo</h5>

              <p className="text-darkGrayishBlue">
                "We have been able to cancel so many other subscriptions
                since using Manage. There is no more cross-channel confusion
                and everyone is much more focused."
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="flex flex-col items-center space-y-6 rounded-lg bg-veryLightGray p-6">
              <img src="img/avatar-richard.png" alt="Richard Watts" className="w-16" />

              <h5 className="text-lg font-bold">Richard Watts</h5>

              <p className="text-darkGrayishBlue">
                "Manage has supercharged our team's workflow. The ability
                to maintain visibility on larger milestones at all times
                keeps everyone motivated."
              </p>
            </div>

          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#"
              className="bg-brightRed p-3 px-6 text-white rounded-full hover:bg-brightRedLight"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="mt-12 bg-brightRed">
        <div className="container mx-auto flex flex-col items-center justify-between space-y-12 py-24 md:flex-row md:space-y-0">

          <h2 className="text-center text-5xl font-black text-white">
            Simplify how your team works today
          </h2>

          <div>
            <a
              href="#"
              className="rounded-full bg-white p-3 px-6 text-brightRed hover:bg-gray-900 hover:text-white"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-brightRed bg-veryDarkBlue">

        <div className="container mx-auto flex flex-col-reverse justify-between space-y-8 px-6 py-10 md:flex-row md:space-y-0">

          {/* Logo and Social Links */}
          <div className="flex flex-col items-center justify-between md:items-start">

            <div>
              <img src="img/logo.svg" className="h-8" alt="Manage Logo" />
            </div>

            <div className="mt-6 flex space-x-4">

              <a href="#" aria-label="Facebook">
                <img src="img/icon-facebook.svg" alt="" />
              </a>

              <a href="#" aria-label="YouTube">
                <img src="img/icon-youtube.svg" alt="" />
              </a>

              <a href="#" aria-label="Twitter">
                <img src="img/icon-twitter.svg" alt="" />
              </a>

              <a href="#" aria-label="Pinterest">
                <img src="img/icon-pinterest.svg" alt="" />
              </a>

              <a href="#" aria-label="Instagram">
                <img src="img/icon-instagram.svg" alt="" />
              </a>

            </div>
          </div>

          {/* Footer Navigation */}
          <div className="flex justify-center space-x-16 text-white">

            <div className="flex flex-col space-y-3">
              <a href="#" className="hover:text-brightRed">Home</a>
              <a href="#" className="hover:text-brightRed">Pricing</a>
              <a href="#" className="hover:text-brightRed">Products</a>
              <a href="#" className="hover:text-brightRed">About</a>
            </div>

            <div className="flex flex-col space-y-3">
              <a href="#" className="hover:text-brightRed">Careers</a>
              <a href="#" className="hover:text-brightRed">Community</a>
              <a href="#" className="hover:text-brightRed">Privacy Policy</a>
            </div>

          </div>

          {/* Footer Form */}
          <div className="flex flex-col justify-between">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="flex space-x-3">
                <input
                  type="email"
                  className="flex-1 rounded-full bg-amber-50 px-4 focus:outline-none"
                  placeholder="Your email address"
                  aria-label="Your email address"
                />

                <button
                  type="submit"
                  className="rounded-full bg-brightRed px-6 py-2 text-white hover:bg-brightRedLight"
                >
                  Go
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="mx-auto p-6 text-center text-white">
          Copyright &copy; 2026 All Rights Reserved
        </div>

      </footer>
    </>
  );
}
