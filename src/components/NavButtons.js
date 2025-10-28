import React from 'react';
import '../styles.css'; // Імпорт стилів для вигляду кнопки

/**
 * Компонент-кнопка для переходу на зовнішній сайт.
 * @param {string} href - URL зовнішнього сайту.
 * @param {string} text - Текст, що відображається на кнопці.
 * @param {string} target - Куди відкривати посилання (_blank - нове вікно/вкладка).
 * @param {string} rel - Відносини для безпеки, якщо target="_blank".
 */
export default function NavButtons({ 
  href, 
  text, 
  target = "_blank", // За замовчуванням відкриваємо в новій вкладці
  rel = "noopener noreferrer" // Рекомендовано для безпеки з target="_blank"
}) {
  return (
    <a 
      href={href} 
      target={target} 
      rel={rel} 
      className="external-link-button"
    >
      {text}
    </a>
  );
}