import { useState } from "react";
import Achievements from "./Data/achievements";
import "./Achievement.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function AchievementPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const leftLogic = () => setCurrentIndex((index) => index === 0 ? Achievements.length - 1 : index - 1);
  const rightLogic = () => setCurrentIndex((index) => index === Achievements.length - 1 ? 0 : index + 1);

  return (
    <section className="achievementsSection">
      <div className="container achievementsInner">
        <div className="sectionHeading">
          <span>ACHIEVEMENTS &amp; CERTIFICATIONS</span>
          <h2>Verified Credentials</h2>
        </div>
        <article className="credentialCard">
          <div className="credentialImage">
            <button type="button" aria-label="Previous certificate" onClick={leftLogic} className="certificateArrow left"><FontAwesomeIcon icon={faArrowLeft} /></button>
            <img src={Achievements[currentIndex].image} alt={`Rohit Shukla achievement or certification ${currentIndex + 1}`} />
            <button type="button" aria-label="Next certificate" onClick={rightLogic} className="certificateArrow right"><FontAwesomeIcon icon={faArrowRight} /></button>
          </div>
          <div className="credentialCopy">
            <div className="credentialCounter">{String(currentIndex + 1).padStart(2, "0")} / {String(Achievements.length).padStart(2, "0")}</div>
            <span>{Achievements[currentIndex].issuer}</span>
            <h3>{Achievements[currentIndex].title}</h3>
            <p>{Achievements[currentIndex].description}</p>
            {Achievements[currentIndex].date && (
              <div className="credentialMeta">
                <small>Date</small>
                <strong>{Achievements[currentIndex].date}</strong>
              </div>
            )}
            {Achievements[currentIndex].credentialId && (
              <div className="credentialMeta">
                <small>Certificate / Credential ID</small>
                <strong>{Achievements[currentIndex].credentialId}</strong>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
