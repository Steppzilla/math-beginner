import React, {ChangeEvent, useState} from "react";

export default function Aufgabe(
    props: {
        aktuelleReihe: number,
    }
) {
    const [randomZahl, setRandomZahl] = useState<number>(props.aktuelleReihe)
    const [inputValue, setInputValue] = useState<string>('')
    const [text, setText] = useState<string>('')

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    }

    const antwortAuswerten = () => {

        const richtigeLoesung = loesungBestimmen();

        if (richtigeLoesung === parseInt(inputValue)) {

            setText(
                "Richtig! " +
                randomZahl + " × " + props.aktuelleReihe +
                " = " + richtigeLoesung
            );

            randomZahlSetzen();

        } else {

            setText(
                "Leider falsch! " +
                randomZahl + " × " + props.aktuelleReihe +
                " = " + richtigeLoesung
            );

        }

        setInputValue("");
    };

    const loesungBestimmen = () => {
       return  props.aktuelleReihe * randomZahl;
    }

    const randomZahlSetzen = () => {
        setRandomZahl(Math.floor((Math.random()) * 10 + 1));
    }


    return (
        <div className="aufgabenContainer noprint">

            <h3 className="aufgabenTitel">Kleine Rechenaufgabe</h3>

            <div className="aufgabenRechnung">
                <span>{randomZahl}</span>
                <span className="malzeichen">×</span>
                <span>{props.aktuelleReihe}</span>
                <span>=</span>

                <input
                    type="number"
                    value={inputValue}
                    onChange={handleChange}
                    placeholder="?"
                />
            </div>

            <button
                className="aufgabenButton"
                onClick={antwortAuswerten}
            >
                Antwort prüfen
            </button>

            {text && (
                <p className="aufgabenErgebnis">
                    {text}
                </p>
            )}

        </div>
    );

}
