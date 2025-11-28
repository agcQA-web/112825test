import React from "react";

interface TestProps {
  h1Text?: string;
  h2Text?: string;
  h4Text?: string;
}

export default function Test({
  h1Text = "Header 1",
  h2Text = "Header 2",
  h4Text = "Header 4",
}: TestProps) {
  return (
    <div className="bg-white">
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {h1Text}
      </h1>
      <h2 className="text-3xl font-semibold tracking-tight h-[40px] text-black">
        {h2Text}
      </h2>
      <h4 className="text-xl font-semibold tracking-tight h-[40px] text-black">
        {h4Text}
      </h4>
    </div>
  );
}
