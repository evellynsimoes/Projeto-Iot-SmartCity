// import { useState, useEffect } from "react";
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
// import { Activity, AlertCircle, Wind } from "lucide-react";
// import { Card } from "../components/Card";
import estilo from './Grafico.module.css'

export function Grafico() {
    return (
        <section className={estilo.conteudoGrafico}>
            <header className={estilo.cabecalho}>
                <div className={estilo.titulo}>
                    <div className={estilo.logo}>
                        <img src="src/assets/iconLogo.png" alt="" />
                        <h1>Monitoramento de Gás</h1>
                    </div>
                    <p>Sistema de monitoramento ambiental de gás</p>
                </div>

                <div className={estilo.botaoInformativo}>
                    <button>Atualização em tempo real</button>
                </div>
            </header>

            <main className={estilo.cards}>
                <div className={estilo.cardsMenores}>
                    <div className={estilo.nivelAtual}>
                        <div className={estilo.nivelAtualHeader}>
                            <div className={estilo.tituloNivel}>
                                <img src="src/assets/wind.png" alt="" />
                                <p>Nível Atual</p>
                            </div>
                            <button className={estilo.botaoNivel}>Normal</button>
                        </div>

                        <div className={estilo.numeroNivel}>
                            <h2>100</h2>
                            <p> / 300ppm</p>
                        </div>

                        <div className={estilo.barraProgresso}>
                            <div className={estilo.barra}>
                                <div className={estilo.progressoPreenchido} style={{ width: `${(100 / 300) * 100}%` }}></div>
                            </div>
                            <div className={estilo.numeros}>
                                <p>0</p>
                                <p>150</p>
                                <p>300</p>
                            </div>
                        </div>
                    </div>

                    <div className={estilo.cardMaximo}>
                        <div className={estilo.texto}>
                            <p>Máximo</p>
                            <p>118ppm</p>
                        </div>

                        <button><img src="src/assets/setaCima.png" alt="" /></button>
                    </div>

                    <div className={estilo.cardMedia}>
                        <div className={estilo.texto}>
                            <p>Média</p>
                            <p>78ppm</p>
                        </div>

                        <button><img src="src/assets/setaMedia.png" alt="" /></button>
                    </div>

                    <div className={estilo.cardMin}>
                        <div className={estilo.texto}>
                            <p>Mínimo</p>
                            <p>52ppm</p>
                        </div>

                        <button><img src="src/assets/setaMin.png" alt="" /></button>
                    </div>

                    <div className={estilo.cardInfo}>
                        <div className={estilo.textoInfo}>
                            <img src="src/assets/info.png" alt="" />
                            <p>Informações</p>
                        </div>

                        <p>Os níveis de gás estão normais. Continue monitorando</p>
                    </div>
                </div>

                
            </main>
        </section>
    )
}
