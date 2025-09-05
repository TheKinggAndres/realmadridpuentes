import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitch,
  FaSnapchatGhost,
  FaTiktok,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFutbol } from "react-icons/fa";

import "./style.css"; // Importa el CSS separado

function Puentes() {
  return (
    <div className="container">
      {/* FOOTER */}
      <footer className="footer">
        {/* Parte superior: Logo + Redes */}
        <div className="footer-top">
          {/* Logo */}
          <img
            src="https://www.realmadrid.com/StaticFiles/RealMadridResponsive/images/header_logo.svg"
            alt="Real Madrid"
            className="logo"
          />

          {/* Redes sociales */}
          <div className="socials">
            <a href="https://www.facebook.com/RealMadrid/" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/realmadrid/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://twitter.com/realmadrid" target="_blank" rel="noreferrer">
              <FaXTwitter />
            </a>
            <a href="https://www.youtube.com/realmadrid" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
            <a href="https://onefootball.com/es/equipo/real-madrid-26" target="_blank" rel="noreferrer">
              <FaFutbol />
            </a>
            <a href="https://www.twitch.tv/realmadrid" target="_blank" rel="noreferrer">
              <FaTwitch />
            </a>
            <a href="https://www.snapchat.com/add/realmadrid" target="_blank" rel="noreferrer">
              <FaSnapchatGhost />
            </a>
            <a href="https://www.tiktok.com/@realmadrid" target="_blank" rel="noreferrer">
              <FaTiktok />
            </a>
          </div>
        </div>

        {/* Línea separadora */}
        <hr />

        {/* Parte inferior */}
        <div className="footer-bottom">
          <p>Real Madrid © 2025 Todos los derechos reservados</p>
          <div className="footer-links">
            <a href="https://www.realmadrid.com/sponsors" target="_blank" rel="noreferrer">
              VER TODOS LOS PATROCINADORES
            </a>
            <span>·</span>
            <a href="#">Aviso Legal</a>
            <span>·</span>
            <a href="#">Política de Privacidad</a>
            <span>·</span>
            <a href="#">Política de Cookies</a>
            <span>·</span>
            <a href="#">Canal de información</a>
            <span>·</span>
            <a href="https://www.realmadrid.com" target="_blank" rel="noreferrer">
              realmadrid.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Puentes;
