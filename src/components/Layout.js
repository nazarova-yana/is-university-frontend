import React from 'react';
import Header from './Header'; // Припускаємо, що ваш хедер називається Header

export default function Layout({ children }) {
  return (
    <div className="app-layout">
      {/* 1. Хедер розміщено тут, поза динамічним контентом */}
      <Header /> 
      
      <main className="main-content">
        {/* 2. 'children' – це динамічний контент, тобто поточна сторінка */}
        {children} 
      </main>
      
      {/* Якщо є футер, він також тут */}
      {/* <Footer /> */}
    </div>
  );
}