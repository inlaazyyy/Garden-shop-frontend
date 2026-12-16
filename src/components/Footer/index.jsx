import React from "react"
import styles from './index.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <h4>Contact</h4>
                <div>
                    <div>
                        <p>Phone</p>
                        <p>+7 (499) 350-66-04</p>
                    </div>
                    <div>
                        <p>Socials</p>
                        <p>Instagram & WhatsApp</p>
                    </div>
                    <div>
                        <p>Address</p>
                        <p>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
                    </div>
                    <div>
                        <p>Working Hours</p>
                        <p>24 hours a day</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}