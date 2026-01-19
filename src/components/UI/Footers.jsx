import footerContact from "../../api/footerApi.json";
import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import { NavLink } from "react-router-dom";

let ICON_COLOR = "#4C51BF";

const footerIcon = {
  MdPlace: <MdPlace size={30} color={ICON_COLOR} />,
  IoCallSharp: <IoCallSharp size={30} color={ICON_COLOR} />,
  TbMailPlus: <TbMailPlus size={30} color={ICON_COLOR} />,
};
export const Footers = () => {
  return (
    <footer className="footer-section">
      <div className="container grid grid-three-cols">
        {footerContact.map((contact, index) => {
          const { icon, title, details } = contact;
          return (
            <div className="footer-contact" key={index}>
              <div className="icon">{footerIcon[icon || null]}</div>
              <div className="footer-contact-text">
                <p>{title}</p>
                <p>{details}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="copyright-area">
        <div className="container">
          <div className="grid grid-two-cols">
            <div className="copyright-text">
              <p>
                copyright &copy; 2025, All rights reserved
                <a
                  href="https://www.linkedin.com/in/sachin-v99/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Developed by Sachin V
                </a>
              </p>
            </div>

            <div className="footer-menu">
              <ul>
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/sachin-v99/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Linkedin
                  </a>
                </li>

                <li>
                  <a
                    href="https://github.com/Sachinv99"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Github
                  </a>
                </li>
                <li>
                  <a
                    href="https://leetcode.com/u/sachin-v99/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LeetCode
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
