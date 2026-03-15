// "use client";
// import Link from "next/link";
// import scss from "./Header.module.scss";

// const router = [
//   { id: 1, href: "homi", name: "Homi" },
//   { id: 2, href: "doctors", name: "Doctors" },
//   { id: 3, href: "departaments", name: "Departaments" },
//   { id: 4, href: "contacts", name: "Contacts" },
// ];

// const addSections = (id: string) => {
//   const element = document.getElementById(id);
//   if (element) {
//     element.scrollIntoView({ behavior: "smooth" });
//   }
// };

// const Header = () => {
//   return (
//     <div id={scss.Header}>
//       <div className="container">
//         <div className={scss.Header}>
//           <h1>Med Project</h1>

//           <div className={scss.Header_nav}>
//             {router.map((el) => (
//               <Link
//                 href={`#${el.href}`}
//                 key={el.id}
//                 onClick={() => addSections(el.href)}
//               >
//                 {el.name}
//               </Link>
//             ))}
//           </div>

//           <div className={scss.btns}>
//             <button>Записаться</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;

"use client";
import Link from "next/link";
import { useState } from "react";
import scss from "./Header.module.scss";

const routes = [
  { id: 1, href: "homi", name: "Home" },
  { id: 2, href: "doctors", name: "Doctors" },
  { id: 3, href: "departaments", name: "Departaments" },
  { id: 4, href: "contacts", name: "Contacts" },
];

const addSections = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={scss.header}>
      <div className="container">
        <div className={scss.navbar}>
          <h1 className={scss.logo}>Med Project</h1>

          <nav className={`${scss.nav} ${isOpen ? scss.active : ""}`}>
            {routes.map((el) => (
              <Link
                href={`#${el.href}`}
                key={el.id}
                onClick={() => addSections(el.href)}
              >
                {el.name}
              </Link>
            ))}
          </nav>

          <div className={scss.menuToggle} onClick={() => setIsOpen(!isOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
