import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import styles from "./Footer.module.css"
interface FooterProps {
    logo: string
    description: string
    email: string
    phone: string
    Address: string
}
const Footer = ({ logo, description, email, phone, Address }: FooterProps) => {
    return (
<div className={styles.FooterSec}>
            <div className={styles.Footer}>
            <div className={styles.FooterOrganizer}>
                <div className={styles.Logodiv}>
                    <img src={logo} alt="logo" className={styles.logo} />
                    <p className={styles.description}>{description}</p>
                    <div className={styles.contactInfo}>
                        <div className={styles.con}>
                            <div className={styles.container}><MdEmail /></div>
                            <span>{email}</span>
                        </div>
                        <div className={styles.con}>
                            <div className={styles.container}><FaPhoneAlt /></div>
                            <span>{phone}</span>
                        </div>
                        <div className={styles.con}>
                            <div className={styles.container}><IoLocationSharp /></div>
                            <span>{Address}</span>
                        </div>
                    </div>
                </div>
                <div className={styles.lists}>
                <div className={styles.lists1}>
                                    <div className={styles.List}>
                    <h3 className={styles.h3}>Home</h3>
                    <ul className={styles.ul}>
                        <li className={styles.li}>Features</li>
                        <li className={styles.li}>Our Testimonials</li>
                        <li className={styles.li}>FAQ</li>
                    </ul>
                </div>
                <div className={styles.List}>
                    <h3 className={styles.h3}>About Us</h3>
                    <ul className={styles.ul}>
                        <li className={styles.li}>Our Mission</li>
                        <li className={styles.li}>Our Vission</li>
                        <li className={styles.li}>Awards and Recognitions</li>
                        <li className={styles.li}>History</li>
                        <li className={styles.li}>Teachers</li>
                    </ul>
                </div>
                </div>
                <div className={styles.lists1}>
                                    <div className={styles.List}>
                    <h3 className={styles.h3}>Academics</h3>
                    <ul className={styles.ul}>
                        <li className={styles.li}>Special Features</li>
                        <li className={styles.li}>Gallery</li>
                    </ul>
                </div>
                <div className={styles.List}>
                    <h3 className={styles.h3}>Contact Us</h3>
                    <ul className={styles.ul}>
                        <li className={styles.li}>Information</li>
                        <li className={styles.li}>Map & Direction</li>
                    </ul>
                </div>
                </div>
                </div>
            </div>
            <div className={styles.line}></div>
            <div className={styles.termSec}>
            <div className={styles.Terms}>
            <span className={styles.span}>Terms of Service</span>
            <span className={styles.span}>Privacy Policy</span>
            <span className={`${styles.span} ${styles.Noborder}`}>Cookie Policy</span>
            </div>
            <div className={styles.socialContainer}>
                <div className={styles.social}>
                    <FaFacebook />
                </div>
            <div className={styles.social}>
                <FaTwitter />
            </div>
            <div className={styles.social}>
                    <FaLinkedin />
                </div>
            </div>
            </div>
            <div className={styles.line}></div>
            <p className={styles.copyRight}>Copyright © [2023] Little Learners Academy. All rights reserved.</p>
        </div>
 </div>
    )
}

export default Footer
