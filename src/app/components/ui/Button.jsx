import React from 'react';
import Link from 'next/link';

export default function Button({
  href,
  onClick,
  variant = "outline",
  uppercase = true,
  tracking = "tracking-[2px]",
  children,
  className = ""
}) {
  const sizing = variant === "heroOutline"
    ? "px-[25px] py-3 font-libre text-sm leading-4 font-normal"
    : `px-8 w1101:px-6 py-3.5 w1367:px-6 w1280:px-4 w1367:py-3 w1101:py-3 text-[13px] font-semibold ${tracking}`;
  const baseClasses = `inline-block cursor-pointer rounded-full text-center transition duration-300 ${uppercase ? "uppercase" : ""} ${sizing}`;

  const variants = {
    outline: "border border-[#16110f] text-black bg-transparent hover:border-[#e07f2a] hover:bg-[#e07f2a] hover:text-white dark:border-white dark:text-white dark:hover:border-[#e07f2a] dark:hover:bg-[#e07f2a]",
    solid: "bg-[#16110f] text-white border border-[#16110f] hover:bg-[#e07f2a] hover:border-[#e07f2a] dark:bg-white dark:text-black dark:border-white dark:hover:bg-[#e07f2a] dark:hover:text-white",
    orangeOutline: "border border-[#e07f2a] text-[#e07f2a] bg-transparent hover:bg-[#e07f2a] hover:text-white",
    orangeSolid: "bg-[#e07f2a] text-white border border-[#e07f2a] hover:bg-transparent hover:text-[#e07f2a]",
    heroOutline: "border border-white bg-transparent text-white hover:bg-[#ff9000]"
  };

  const finalClasses = `${baseClasses} ${variants[variant] || variants.outline} ${className}`;

  if (href) {
    return (
      <Link href={href} className={finalClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={finalClasses}>
      {children}
    </button>
  );
}
