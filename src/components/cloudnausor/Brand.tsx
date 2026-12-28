import Image from "next/image";
export function Brand() {
  return (
    <>
      <span className="brand-mark" aria-hidden="true">
        <Image
          src="/images/cloudnausor-mark.svg"
          alt=""
          width={42}
          height={42}
          unoptimized
        />
      </span>
      <span className="brand-wordmark">
        CloudNausor<span>Technologies</span>
      </span>
    </>
  );
}
