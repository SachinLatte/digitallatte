"use client";

import React, { useState, useEffect } from "react";
import ContactForm from "./ContactForm";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa6";

const WORDS = [
  "Digital",
  "Strategy",
  "Business",
  "Creative",
  "Ideas",
  "AI",
  "Production",
];

export default function ContactSection({
  title,
  legacyEndpoint,
  className = "",
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Text changing typing animation
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % WORDS.length);
        setVisible(true);
      }, 400); // Wait for fade out to complete before changing word
    }, 1900); // 1.5s display + 0.4s fade transition
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="say_hello"
      className={`w-full bg-[#16110f] text-white py-20 md:py-28 w992:py-15 w769:py-10 w501:py-5 px-24 w1101:px-13 w501:px-5 ${className}`}
    >
      <div className="max-w-[1700px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 w1281:gap-5">
          {/* Left Box */}
          <div className="flex flex-col justify-start w-full">
            <h4 className="font-libre text-white lg:text-[75px] font-semibold w1470:text-[60px] font-black capitalize tracking-[2px] leading-[102px] w1536:leading-[80px] mb-8 text-left">
              Let&apos;s Talk <br />
              <span
                className={`text-white transition-opacity duration-300 block ${visible ? "opacity-100" : "opacity-0"}`}
              >
                {WORDS[wordIndex]}
              </span>
            </h4>

            <h5 className="text-white text-[20px] w1367:text-[18px] font-normal tracking-[1px] mb-10 text-left">
              Let&apos;s discuss your project at{" "}
              <a
                href="mailto:ideas@digitallatte.in"
                className="text-[#ff9000] hover:underline font-semibold transition-colors duration-300"
              >
                ideas@digitallatte.in
              </a>
            </h5>

            <ul
              className="flex items-center space-x-2"
              style={{ "--hover-cup": `url('${basePath}/img/hover-cup.webp')` }}
            >
              <li className="group inline-flex items-center justify-center m-0 w-[62px] h-[62px] transition-all duration-300 ease-in-out hover:bg-[image:var(--hover-cup)] hover:bg-contain hover:bg-center hover:bg-no-repeat">
                <a
                  href="https://www.facebook.com/AgencyDigitalLatte"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook"
                  className="flex items-center justify-center w-[54px] h-[54px] rounded-full text-[#675b57] text-[26px] transition-all duration-300 ease-in-out group-hover:text-[#ff9000]"
                >
                  <FaFacebookF />
                </a>
              </li>
              <li className="group inline-flex items-center justify-center m-0 w-[62px] h-[62px] transition-all duration-300 ease-in-out hover:bg-[image:var(--hover-cup)] hover:bg-contain hover:bg-center hover:bg-no-repeat">
                <a
                  href="https://twitter.com/Digitallatte"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Twitter"
                  className="flex items-center justify-center w-[54px] h-[54px] rounded-full text-[#675b57] text-[26px] transition-all duration-300 ease-in-out group-hover:text-[#ff9000]"
                >
                  <FaTwitter />
                </a>
              </li>
              <li className="group inline-flex items-center justify-center m-0 w-[62px] h-[62px] transition-all duration-300 ease-in-out hover:bg-[image:var(--hover-cup)] hover:bg-contain hover:bg-center hover:bg-no-repeat">
                <a
                  href="https://www.linkedin.com/company/digital-latte/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  className="flex items-center justify-center w-[54px] h-[54px] rounded-full text-[#675b57] text-[26px] transition-all duration-300 ease-in-out group-hover:text-[#ff9000]"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="group inline-flex items-center justify-center m-0 w-[62px] h-[62px] transition-all duration-300 ease-in-out hover:bg-[image:var(--hover-cup)] hover:bg-contain hover:bg-center hover:bg-no-repeat">
                <a
                  href="https://www.instagram.com/digitallatte/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                  className="flex items-center justify-center w-[54px] h-[54px] rounded-full text-[#675b57] text-[26px] transition-all duration-300 ease-in-out group-hover:text-[#ff9000]"
                >
                  <FaInstagram />
                </a>
              </li>
            </ul>
          </div>

          {/* Right Box */}
          <div className="say_hello_main_right w-full flex flex-col justify-center">
            <ContactForm sourcePage={title} legacyEndpoint={legacyEndpoint} />
          </div>
        </div>
      </div>
    </section>
  );
}
