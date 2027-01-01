import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{f as t,u as n}from"./vendor-common-CBhu8PaU.js";import{r}from"./vendor-react-DUkJQQok.js";import{D as i}from"./profileService-yzWls1kA.js";import{t as a}from"./ProfileAvatar-BgSuyUR5.js";var o=e(t(),1),s=r(),c=n(),l=({isOpen:e,profile:t,mode:n,onSuccess:r,onClose:l,titleOverride:u})=>{let[d,f]=(0,o.useState)(``),[p,m]=(0,o.useState)(1),[h,g]=(0,o.useState)(``),[_,v]=(0,o.useState)(!1);(0,o.useEffect)(()=>{e&&(f(``),m(1),g(``),v(!1))},[e]);let y=(0,o.useCallback)(e=>{v(!0),i.error(e);let t=setTimeout(()=>{f(``),v(!1)},600);return()=>clearTimeout(t)},[]),b=(0,o.useCallback)(e=>{if(_||d.length>=4)return;let a=d+e;f(a),a.length===4&&(n===`enter`?a===t.pin?setTimeout(()=>{r(a)},120):setTimeout(()=>{y(`Incorrect PIN`)},100):p===1?(g(a),setTimeout(()=>{f(``),m(2)},180)):a===h?setTimeout(()=>{i.success(`PIN set successfully!`),r(a)},120):setTimeout(()=>{y(`PINs do not match. Please try again.`),m(1),g(``)},100))},[d,_,n,t.pin,p,h,r,y]),x=(0,o.useCallback)(()=>{_||d.length===0||f(e=>e.slice(0,-1))},[_,d.length]);if((0,o.useEffect)(()=>{if(!e)return;let t=e=>{e.key>=`0`&&e.key<=`9`?(e.preventDefault(),b(e.key)):e.key===`Backspace`?(e.preventDefault(),x()):e.key===`Escape`&&(e.preventDefault(),l())};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e,b,x,l]),!e||typeof document>`u`||!document.body)return null;let S=`Enter the PIN for ${t.name}`;return u?S=u:n===`set`&&(S=p===1?`Enter a 4-digit PIN for ${t.name}`:`Confirm the PIN for ${t.name}`),(0,s.createPortal)((0,c.jsxs)(`div`,{style:{position:`fixed`,inset:0,zIndex:100080,background:`rgba(0, 0, 0, 0.52)`,backdropFilter:`blur(24px) saturate(160%)`,WebkitBackdropFilter:`blur(24px) saturate(160%)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`16px`,animation:`cinemaFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)`},onClick:l,children:[(0,c.jsx)(`style`,{children:`
        @keyframes cinemaPinPop {
          0% { opacity: 0; transform: scale(0.92) translateY(12px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes cinemaPinShake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
        .cinema-keypad-btn {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.07);
          border: none;
          color: #ffffff;
          font-size: 25px;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          user-select: none;
          transition: background 0.12s ease, transform 0.12s ease;
          outline: none;
        }
        .cinema-keypad-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          transform: scale(1.05);
        }
        .cinema-keypad-btn:active {
          background: rgba(255, 255, 255, 0.28);
          transform: scale(0.95);
        }
        .cinema-keypad-cancel {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.65);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          padding: 8px 12px;
          border-radius: 10px;
          transition: color 0.15s ease, background 0.15s ease;
          outline: none;
        }
        .cinema-keypad-cancel:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.08);
        }
        .cinema-keypad-backspace {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          width: 68px;
          height: 68px;
          border-radius: 50%;
          transition: color 0.15s ease, transform 0.12s ease;
          outline: none;
        }
        .cinema-keypad-backspace:hover {
          color: #ffffff;
          transform: scale(1.1);
        }
        .cinema-keypad-backspace:active {
          transform: scale(0.92);
        }
      `}),(0,c.jsxs)(`div`,{onClick:e=>e.stopPropagation(),style:{width:`100%`,maxWidth:`340px`,background:`rgba(255, 255, 255, 0.06)`,backdropFilter:`blur(32px) saturate(180%)`,WebkitBackdropFilter:`blur(32px) saturate(180%)`,border:`none`,borderRadius:`28px`,padding:`36px 26px 30px`,boxShadow:`0 24px 64px rgba(0, 0, 0, 0.45)`,display:`flex`,flexDirection:`column`,alignItems:`center`,animation:_?`cinemaPinShake 0.4s ease`:`cinemaPinPop 0.2s cubic-bezier(0.16, 1, 0.3, 1)`,userSelect:`none`},children:[(0,c.jsx)(`div`,{style:{transform:`scale(1.05)`,marginBottom:`4px`},children:(0,c.jsx)(a,{avatarKey:t.avatar,size:56,gradient:t.avatarColor})}),(0,c.jsx)(`h3`,{style:{margin:`16px 0 18px`,fontSize:`17px`,fontWeight:700,color:`#ffffff`,letterSpacing:`-0.2px`,textAlign:`center`,lineHeight:1.3},children:S}),(0,c.jsx)(`div`,{style:{display:`flex`,gap:`14px`,marginBottom:`28px`,justifyContent:`center`,alignItems:`center`},children:[0,1,2,3].map(e=>{let t=d.length>e;return(0,c.jsx)(`div`,{style:{width:`12px`,height:`12px`,borderRadius:`50%`,background:t?_?`#ef4444`:`#ffffff`:`transparent`,border:t?_?`1.5px solid #ef4444`:`1.5px solid #ffffff`:`1.5px solid rgba(255, 255, 255, 0.4)`,boxShadow:t?_?`0 0 12px rgba(239, 68, 68, 0.8)`:`0 0 10px rgba(255, 255, 255, 0.85)`:`none`,transition:`all 0.15s ease`,transform:t?`scale(1.15)`:`scale(1)`}},e)})}),(0,c.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 68px)`,gap:`16px 20px`,justifyContent:`center`,alignItems:`center`},children:[[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`].map(e=>(0,c.jsx)(`button`,{type:`button`,className:`cinema-keypad-btn`,onClick:()=>b(e),children:e},e)),(0,c.jsx)(`button`,{type:`button`,className:`cinema-keypad-cancel`,onClick:l,children:`Cancel`}),(0,c.jsx)(`button`,{type:`button`,className:`cinema-keypad-btn`,onClick:()=>b(`0`),children:`0`}),(0,c.jsx)(`button`,{type:`button`,className:`cinema-keypad-backspace`,onClick:x,title:`Delete`,children:(0,c.jsxs)(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,c.jsx)(`path`,{d:`M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z`}),(0,c.jsx)(`line`,{x1:`18`,y1:`9`,x2:`12`,y2:`15`}),(0,c.jsx)(`line`,{x1:`12`,y1:`9`,x2:`18`,y2:`15`})]})})]})]})]}),document.body)};export{l as t};