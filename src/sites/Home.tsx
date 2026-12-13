
import React, { useState } from 'react';
import './Home.css';
import Table from "../container/Table";
import ColorPicker from "../container/ColorPicker";
import ArrayService from "../service/ArrayService";
import NumberPicker from "../container/NumberPicker";
import ColorPaletteService from "../service/ColorPaletteService";
import Aufgabe from "../container/Aufgabe";

export default function Home() {

    const {
        allItems,
        newEmptyArray,
        newColoredArray,
        changeBoxColor,
        chosenColor,
        setChosenColor,
        reihenZahl,
        setReihenzahl,
    } = ArrayService();

    const { myColors, changeColor } = ColorPaletteService();

    const format =true;
    const [showPrintMenu, setShowPrintMenu] = useState(false);

    const handleReset = () => {
        newEmptyArray();
    };

    const handlePrint = (mode: 'schablone' | 'print-no-color' | 'print-color') => {
        document.body.classList.remove(
            'print-schablone',
            'print-no-color',
            'print-color'
        );

        document.body.classList.add(
            `print-${mode === 'schablone' ? 'schablone' : mode.replace('print-', '')}`
        );

        const cleanup = () => {
            document.body.classList.remove(
                'print-schablone',
                'print-no-color',
                'print-color'
            );

            window.removeEventListener('afterprint', cleanup);
        };

        window.addEventListener('afterprint', cleanup);
        window.print();
    };

    const printSchablone = () => handlePrint('schablone');
    const printTabelleNoColor = () => handlePrint('print-no-color');
    const printTabelleColor = () => handlePrint('print-color');

    return (
        <>

            {/* OBERE LEISTE: NUR DRUCKMENÜ */}

            <div className="actionBar noprint">

                <div className="actionContainer">

                    <button
                        className="actionMainButton printMainButton"
                        onClick={() => setShowPrintMenu(!showPrintMenu)}
                    >
                        <span>🖨 Drucken</span>
                        <span>{showPrintMenu ? "▲" : "▼"}</span>
                    </button>

                    {showPrintMenu && (
                        <div className="actionDropdown printDropdown">

                            <button onClick={() => {
                                setShowPrintMenu(false);
                                printSchablone();
                            }}>
                                <span>◯</span>
                                <span>
                                    <strong>Schablone</strong>
                                    <small>Nur leere Kreise</small>
                                </span>
                            </button>

                            <button onClick={() => {
                                setShowPrintMenu(false);
                                printTabelleNoColor();
                            }}>
                                <span>◉</span>
                                <span>
                                    <strong>Schwarz-Weiß</strong>
                                    <small>Zahlen ohne Hintergrundfarben</small>
                                </span>
                            </button>

                            <button onClick={() => {
                                setShowPrintMenu(false);
                                printTabelleColor();
                            }}>
                                <span>🎨</span>
                                <span>
                                    <strong>Mit Hintergrundfarben</strong>
                                    <small>Vollständige farbige Tabelle</small>
                                </span>
                            </button>

                        </div>
                    )}

                </div>

            </div>

            {/* FARBWAHL */}

            <ColorPicker
                chosenColor={chosenColor}
                setChosenColor={setChosenColor}
                myColors={myColors}
                changeColor={changeColor}
            />

            {/* ZAHLENTABELLE */}

            <Table
                allItems={allItems}
                chosenColor={chosenColor}
                setColor={changeBoxColor}
                format={format}
                reihenZahl={reihenZahl}
                setReihenZahl={setReihenzahl}
            />

            {/* UNTERE LEISTE */}

            <div className="buttonRowBottom noprint">

                <div className="bottomActionItem">
                    <NumberPicker
                        zahl={reihenZahl}
                        setNumber={setReihenzahl}
                        allItems={allItems}
                        changeBoxColor={changeBoxColor}
                        actualColor={chosenColor}
                        setColoredArray={newColoredArray}
                        myColors={myColors}
                        changeColor={changeColor}
                    />
                </div>

                <button
                    type="button"
                    className="deleteButton"
                    onClick={handleReset}
                >
                    Alle Hintergrundfarben entfernen
                </button>

            </div>

            {/* AUFGABE */}

            <Aufgabe aktuelleReihe={reihenZahl} />

            <div className="printSheets">

                <div className="printSheet">
                    <Table
                        allItems={allItems}
                        chosenColor={chosenColor}
                        setColor={changeBoxColor}
                        format={format}
                        reihenZahl={reihenZahl}
                        setReihenZahl={setReihenzahl}
                    />
                </div>

                <div className="printSheet printSheetCopy">
                    <Table
                        allItems={allItems}
                        chosenColor={chosenColor}
                        setColor={changeBoxColor}
                        format={format}
                        reihenZahl={reihenZahl}
                        setReihenZahl={setReihenzahl}
                    />
                </div>

            </div>

        </>
    );
}
