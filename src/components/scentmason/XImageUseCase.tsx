"use client";

type XImageUseCaseProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
};

export default function XImageUseCase({
  src,
  alt,
  className = "",
  width,
  height,
}: XImageUseCaseProps) {
  return (
    <div
      className={`
        mx-auto
        w-full
        max-w-[560px]
        overflow-hidden
        rounded-2xl
        bg-black
        shadow-md
        sm:max-w-[640px]
        md:max-w-[720px]
        ${className}
      `}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full object-contain"
      />
    </div>
  );
}