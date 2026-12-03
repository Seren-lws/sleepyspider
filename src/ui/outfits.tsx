import type { NoteIcon } from '../game/catalog'
import { Bow, Pip, SPARKLE_PATH } from './icons'

/** 发牌堆最上面那张牌背中间的小图案，每种牌背不一样 */
export function BackEmblem({ back }: { back: string }) {
  switch (back) {
    case 'cat':
      return (
        <svg className="emblem" viewBox="0 0 40 34" aria-hidden="true">
          <g fill="#fff" stroke="#CDBFE0" strokeWidth="1" strokeLinejoin="round">
            <path d="M8.5 15 7.5 3l9.5 7z" />
            <path d="M31.5 15 32.5 3 23 10z" />
          </g>
          <path d="M10 12.5 9.4 6.4l4.6 3.6z M30 12.5l.6-6.1-4.6 3.6z" fill="#F6B6C6" />
          <ellipse cx="20" cy="20" rx="14" ry="11.5" fill="#fff" stroke="#CDBFE0" strokeWidth="1" />
          <g fill="none" stroke="#6B4A55" strokeWidth="1.3" strokeLinecap="round">
            <path d="M12.6 19.2q2.4 2.2 4.8 0" />
            <path d="M22.6 19.2q2.4 2.2 4.8 0" />
            <path d="M20 24q-1.2 1.6-2.6.6M20 24q1.2 1.6 2.6.6" strokeWidth="1" />
          </g>
          <path d="M18.9 22.4h2.2L20 23.8z" fill="#F29BB0" />
          <ellipse cx="11.8" cy="23.4" rx="2.3" ry="1.3" fill="#F8C4D0" opacity=".8" />
          <ellipse cx="28.2" cy="23.4" rx="2.3" ry="1.3" fill="#F8C4D0" opacity=".8" />
        </svg>
      )
    case 'fox':
      return (
        <svg className="emblem" viewBox="0 0 40 36" aria-hidden="true">
          <g fill="#E99262" stroke="#fff" strokeWidth="1" strokeLinejoin="round">
            <path d="M8 17 6 3.5 17 11z" />
            <path d="M32 17 34 3.5 23 11z" />
          </g>
          <path d="M9.6 13.8 8.6 7.4l4.8 3.6zM30.4 13.8l1-6.4-4.8 3.6z" fill="#FFF3E6" />
          <path d="M6.5 20C6.5 13.5 12.6 10 20 10s13.5 3.5 13.5 10c0 5.4-6.2 11-13.5 12-7.3-1-13.5-6.6-13.5-12z" fill="#EE9B6B" stroke="#fff" strokeWidth="1" />
          <path d="M7.5 21.5c3.2-1 6.5.2 12.5 5 6-4.8 9.3-6 12.5-5-1.5 4.8-6.4 9-12.5 10-6.1-1-11-5.2-12.5-10z" fill="#FFF7EE" />
          <g fill="none" stroke="#6B4A55" strokeWidth="1.3" strokeLinecap="round">
            <path d="M12.5 19.8q2.2 2 4.4 0" />
            <path d="M23.1 19.8q2.2 2 4.4 0" />
          </g>
          <circle cx="20" cy="26.5" r="1.7" fill="#5D3D46" />
          <ellipse cx="11.6" cy="23.2" rx="2.2" ry="1.2" fill="#F6B2B6" opacity=".85" />
          <ellipse cx="28.4" cy="23.2" rx="2.2" ry="1.2" fill="#F6B2B6" opacity=".85" />
        </svg>
      )
    case 'wolf':
      return (
        <svg className="emblem" viewBox="0 0 40 38" aria-hidden="true">
          <path d="M26 4a11 11 0 1 0 9 17.5A9 9 0 0 1 26 4z" fill="url(#gold)" opacity=".92" />
          <g fill="#E9EFF8" stroke="#6B7EA8" strokeWidth=".9" strokeLinejoin="round">
            <path d="M10 19 8.5 7l8.5 7z" />
            <path d="M28 19 29.5 7 21 14z" />
            <path d="M8.5 22.5C8.5 16.5 13 13 19 13s10.5 3.5 10.5 9.5c0 5-4.7 10-10.5 11.2-5.8-1.2-10.5-6.2-10.5-11.2z" />
          </g>
          <path d="M11 24c2.8-.6 4.8.4 8 3.6 3.2-3.2 5.2-4.2 8-3.6-1.2 4.2-4.3 7.6-8 8.6-3.7-1-6.8-4.4-8-8.6z" fill="#fff" />
          <path d="M13 21.2q2 1.8 4 0M21 21.2q2 1.8 4 0" fill="none" stroke="#455072" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M17.8 27.6h2.4L19 29.2z" fill="#455072" />
        </svg>
      )
    case 'snowwolf':
      return (
        <svg className="emblem" viewBox="0 0 40 38" aria-hidden="true">
          <path d={SPARKLE_PATH} fill="#FFF5DA" transform="translate(26 2) scale(.42)" />
          <path d={SPARKLE_PATH} fill="#D9ECFF" transform="translate(4 4) scale(.34)" />
          <g fill="#F6FAFF" stroke="#8CA6CC" strokeWidth="1" strokeLinejoin="round">
            <path d="M10.5 18 9 6.5l8.8 7z" />
            <path d="M29.5 18 31 6.5 22.2 13.5z" />
            <path d="M8.5 22C8.5 15.8 13.5 12.2 20 12.2S31.5 15.8 31.5 22c0 5.4-5 10.5-11.5 11.8C13.5 32.5 8.5 27.4 8.5 22z" />
          </g>
          <path d="M11.5 15.6 10.7 10l4.3 3.4zM28.5 15.6l.8-5.6-4.3 3.4z" fill="#D4E3F6" />
          <path d="M13.5 21q2.2 1.8 4.4 0M22.1 21q2.2 1.8 4.4 0" fill="none" stroke="#4A5D7A" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M18.7 27.2h2.6L20 29z" fill="#5D7496" />
          <ellipse cx="12.2" cy="24.2" rx="2" ry="1.1" fill="#F2C8D8" opacity=".75" />
          <ellipse cx="27.8" cy="24.2" rx="2" ry="1.1" fill="#F2C8D8" opacity=".75" />
        </svg>
      )
    case 'cloudcat':
      return (
        <svg className="emblem" viewBox="0 0 42 36" aria-hidden="true">
          <g fill="#fff" stroke="#B7CAE6" strokeWidth=".9" strokeLinejoin="round">
            <path d="M12.5 14.5 11.8 5.5l7.2 5.4z" />
            <path d="M29.5 14.5 30.2 5.5 23 10.9z" />
            <ellipse cx="21" cy="17.5" rx="10.5" ry="8.2" />
          </g>
          <path d="M14 12.5 13.6 8.2l3.4 2.6zM28 12.5l.4-4.3-3.4 2.6z" fill="#F6B6C6" />
          <path d="M15.5 17q2 1.8 4 0M22.5 17q2 1.8 4 0" fill="none" stroke="#6B4A55" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M20.1 19.6h1.8l-.9 1.1z" fill="#F29BB0" />
          <g fill="#fff" stroke="#C5D7EE" strokeWidth=".9">
            <circle cx="11" cy="26.5" r="6" />
            <circle cx="21" cy="25.5" r="7.2" />
            <circle cx="31" cy="26.5" r="5.8" />
            <rect x="10" y="25" width="22" height="7.5" rx="3.7" stroke="none" />
          </g>
        </svg>
      )
    case 'starcat':
      return (
        <svg className="emblem" viewBox="0 0 40 38" aria-hidden="true">
          <path d="M20 2.5l1.6 3.2 3.4-.8-1.4 3.4h-7.2l-1.4-3.4 3.4.8z" fill="url(#gold)" />
          <g fill="#F8F1FF" stroke="#CDB4E6" strokeWidth="1" strokeLinejoin="round">
            <path d="M9 18 8 7.5l8.8 6.4z" />
            <path d="M31 18 32 7.5 23.2 13.9z" />
            <ellipse cx="20" cy="23" rx="13.2" ry="10.8" />
          </g>
          <path d="M10.5 15.5 10 10.5l4.2 3.2zM29.5 15.5l.5-5-4.2 3.2z" fill="#F6B6C6" />
          <path d="M13 22.4q2.2 2 4.4 0M22.6 22.4q2.2 2 4.4 0" fill="none" stroke="#5B3F6E" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M18.9 25.4h2.2L20 26.8z" fill="#E99AAE" />
          <path d={SPARKLE_PATH} fill="url(#gold)" transform="translate(27 4) scale(.35)" />
        </svg>
      )
    case 'stardust':
      return (
        <svg className="emblem" viewBox="0 0 28 28" aria-hidden="true">
          <path d={SPARKLE_PATH} fill="url(#gold)" transform="translate(2 2) scale(1)" />
          <path d={SPARKLE_PATH} fill="#FFF3D6" transform="translate(17 16) scale(.42)" />
          <circle cx="7" cy="21" r="1.1" fill="#FFF3D6" />
        </svg>
      )
    case 'twinmoon':
      return (
        <svg className="emblem" viewBox="0 0 36 36" aria-hidden="true">
          <ellipse cx="18" cy="18" rx="14" ry="8" transform="rotate(-24 18 18)" fill="none" stroke="#F6DDAE" strokeWidth="1" strokeDasharray="2 2.4" opacity=".8" />
          <path d="M17.5 6.5a10 10 0 1 0 7.6 16.4A8.2 8.2 0 0 1 17.5 6.5z" fill="url(#gold)" />
          <path d="M25.5 15a5 5 0 1 0 3.8 8.2A4.2 4.2 0 0 1 25.5 15z" fill="#FFF2D6" />
          <path d={SPARKLE_PATH} fill="#FFF5DA" transform="translate(22 5) scale(.36)" />
        </svg>
      )
    case 'strawberry':
      return (
        <svg className="emblem" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21.5c-4.6-2.6-7.2-6.2-7.2-9.5C4.8 9 8 7.6 12 7.6s7.2 1.4 7.2 4.4c0 3.3-2.6 6.9-7.2 9.5z" fill="#F27C98" stroke="#fff" strokeWidth=".8" />
          <g fill="#FFE9A8">
            <ellipse cx="9" cy="11.5" rx=".6" ry=".9" /><ellipse cx="12" cy="10.6" rx=".6" ry=".9" /><ellipse cx="15" cy="11.5" rx=".6" ry=".9" />
            <ellipse cx="10.4" cy="14.6" rx=".6" ry=".9" /><ellipse cx="13.6" cy="14.6" rx=".6" ry=".9" /><ellipse cx="12" cy="17.6" rx=".6" ry=".9" />
          </g>
          <path d="M12 8.6 7.8 6.4l2.5-.5L9.4 3.6 12 5.4l2.6-1.8-.9 2.3 2.5.5z" fill="#7CC79A" stroke="#fff" strokeWidth=".6" strokeLinejoin="round" />
        </svg>
      )
    case 'pearl':
      return (
        <svg className="emblem" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.5l-1.3-1.2C6.2 15.3 3.4 12.7 3.4 9.5 3.4 6.9 5.4 5 8 5c1.5 0 2.9.7 4 1.8C13.1 5.7 14.5 5 16 5c2.6 0 4.6 1.9 4.6 4.5 0 3.2-2.8 5.8-7.3 9.8z"
            fill="#fff" stroke="var(--gold)" strokeWidth="1" />
          <circle cx="8.6" cy="9" r="1.6" fill="#fff" stroke="#E6D5BE" strokeWidth=".6" />
          <circle cx="7.9" cy="8.4" r=".5" fill="#fff" />
        </svg>
      )
    case 'moon':
      return (
        <svg className="emblem" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.5 3.5a8.5 8.5 0 1 0 6 14.2A7 7 0 0 1 14.5 3.5z" fill="url(#gold)" />
          <path d="M18 5c.3 1.6 1.4 2.7 3 3-1.6.3-2.7 1.4-3 3-.3-1.6-1.4-2.7-3-3 1.6-.3 2.7-1.4 3-3z" fill="#FFF3D6" />
        </svg>
      )
    default:
      return <Bow className="bow" fill="rgba(255,255,255,.9)" />
  }
}

/** 晚安小签的小图标 */
export function NoteEmblem({ icon }: { icon: NoteIcon }) {
  switch (icon) {
    case 'cat': return <BackEmblem back="cat" />
    case 'fox': return <BackEmblem back="fox" />
    case 'wolf': return <BackEmblem back="wolf" />
    case 'moon': return <BackEmblem back="moon" />
    case 'star': return <BackEmblem back="stardust" />
    case 'cloud':
      return (
        <svg className="emblem" viewBox="0 0 36 28" aria-hidden="true">
          <g fill="#fff" stroke="#C5D7EE" strokeWidth="1.1">
            <circle cx="11" cy="17" r="6" />
            <circle cx="19" cy="14" r="7.5" />
            <circle cx="26.5" cy="17.5" r="5" />
            <rect x="10" y="15.5" width="17" height="7.5" rx="3.7" stroke="none" />
          </g>
        </svg>
      )
  }
}

/** 装扮页里的一张牌背小样 */
export function BackPreview({ back }: { back: string }) {
  return (
    <div className="back-preview" data-back={back}>
      <div className="card down"><BackEmblem back={back} /></div>
    </div>
  )
}

/** 装扮页里的一块背景小样 */
export function BgSwatch({ bg }: { bg: string }) {
  return <div className="bg-swatch" data-bg={bg} />
}

/** 装扮页里的一张牌面小样（同时展示纸张底色与双色花色） */
export function FacePreview({ face }: { face: string }) {
  return (
    <div className="face-preview" data-face={face}>
      <div className="face-mini spade">
        <b>A</b>
        <Pip suit="s" />
      </div>
      <div className="face-mini heart">
        <b>K</b>
        <Pip suit="h" />
      </div>
    </div>
  )
}
