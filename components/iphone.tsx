import Image from "next/image";
import { asset } from "@/lib/asset";

type IPhoneProps = {
  /** A 780 × 1688 screenshot of the page, without a status bar. */
  src: string;
  alt: string;
  /** The page has a tab bar, which stays at the foot of the screen. */
  tabBar?: boolean;
  className?: string;
};

export function IPhone({ src, alt, tabBar = false, className = "" }: IPhoneProps) {
  return (
    <div className={`iphone ${className}`}>
      <div className="iphone-body">
        <span className="iphone-button left-0 top-[19%] h-[3.5%]" />
        <span className="iphone-button left-0 top-[26%] h-[7%]" />
        <span className="iphone-button left-0 top-[34.5%] h-[7%]" />
        <span className="iphone-button right-0 top-[29%] h-[11%]" />

        <div className="iphone-screen">
          <div className="iphone-status" aria-hidden="true">
            <span>9:41</span>
            <span className="iphone-island" />
            <StatusIcons />
          </div>
          <Image src={asset(src)} alt={alt} width={780} height={1688} className="w-full" />
          {tabBar && (
            <div className="iphone-tabs">
              <Image src={asset(src)} alt="" width={780} height={1688} />
            </div>
          )}
          <span className="iphone-home" />
        </div>
      </div>
    </div>
  );
}

function StatusIcons() {
  return (
    <svg viewBox="0 0 78 14" fill="currentColor">
      <rect x="0" y="8.5" width="3.4" height="4.5" rx="1" />
      <rect x="5" y="6" width="3.4" height="7" rx="1" />
      <rect x="10" y="3.5" width="3.4" height="9.5" rx="1" />
      <rect x="15" y="1" width="3.4" height="12" rx="1" />
      <g fill="none" stroke="currentColor" strokeWidth="2.3">
        <path d="M25.6 5.2a10.4 10.4 0 0 1 14.8 0" />
        <path d="M28.7 8.4a6.1 6.1 0 0 1 8.6 0" />
      </g>
      <path d="M33 13.2l-2.3-2.5a3.2 3.2 0 0 1 4.6 0z" />
      <rect x="47.5" y="1" width="25" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" />
      <rect x="49.3" y="2.8" width="21.4" height="8.4" rx="2.2" />
      <path d="M74 5v4a2.2 2.2 0 0 0 0-4z" opacity="0.45" />
    </svg>
  );
}
