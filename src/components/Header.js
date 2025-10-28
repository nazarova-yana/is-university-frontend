// components/Header.js

import React from "react";  
import '../styles.css';
import NavButtons from "./NavButtons";

export default function Header(){
    return(
        <div className="header">
            <div className="logo_name">
                <img className="logo" src="zaglushka.jpg" alt='logo'/>
                <h1>Назва сайту затичка</h1>
            </div>
            <NavButtons
        href="/index.html"
        text="єДИНА Сторінка заглушка"  />
            <NavButtons
        href="/index.html"
        text="ще кнопка заглушка"  />
            <NavButtons
        href="/index.html"
        text="кнопка заглушка"  />
        </div>
    )
}