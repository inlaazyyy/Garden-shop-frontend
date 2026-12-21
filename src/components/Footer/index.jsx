import React from "react"
import styles from './index.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <h4>Contact</h4>
                <div className={styles.grid}>
                    <div className={styles.card}>
                        <b><p>Phone</p></b><br></br>
                        <p>+7 (499) 350-66-04</p>
                    </div>
                    <div className={styles.card}>
                        <b><p>Socials</p></b><br></br>
                        <p>Instagram & WhatsApp</p>
                    </div>
                    <div className={styles.card}>
                        <b><p>Address</p></b><br></br>
                        <p>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
                    </div>
                    <div className={styles.card}>
                        <b><p>Working Hours</p></b><br></br>
                        <p>24 hours a day</p>
                    </div>
                </div>
                <iframe 
                    src="https://www.openstreetmap.org/export/embed?bbox=37.63115108013154%2C55.71294255223882%2C37.631735801696784%2C55.7140032556895&amp;layer=mapnik"
                    className={styles.map}
                    title="Map"
                >
                </iframe><br/>
            </div>
        </footer>
    )
}