
import { useState } from "react";
import { NumberType } from "../type/NumberType";

type NumberPickerProps = {
    setNumber: (zahl: number) => void;
    zahl: number;
    allItems: NumberType[][];
    changeBoxColor: (row: number, cell: number, color: string) => void;
    actualColor: string;
    setColoredArray: (num: number, colors: string[]) => void;
    myColors: string[];
    changeColor: (color: string, index: number) => void;
};

export default function NumberPicker(props: NumberPickerProps) {

    const [showNumbers, setShowNumbers] = useState(false);

    const numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const handleSetNumber = (num: number) => {
        props.setNumber(num);
        props.setColoredArray(num, props.myColors);
        setShowNumbers(false);
    };

    return (
        <div className="numberPicker">

            <button
                type="button"
                className="numberPickerToggle"
                onClick={() => setShowNumbers(!showNumbers)}
            >

                <span className="numberPickerLabel">
                    Reihe einfärben
                </span>

                <span className="numberPickerArrow">
                    {showNumbers ? "▲" : "▼"}
                </span>
            </button>

            {showNumbers && (
                <div className="numberPickerDropdown">

                    <div className="numberPickerHeading">
                        Welche Reihe möchtest du sehen?
                    </div>

                    <div className="numberPickerGrid">
                        {numberArray.map(num => (
                            <button
                                type="button"
                                key={num}
                                className={`numberPickerOption ${
                                    props.zahl === num ? "selected" : ""
                                }`}
                                onClick={() => handleSetNumber(num)}
                            >
                                {num}
                            </button>
                        ))}
                    </div>

                </div>
            )}

        </div>
    );
}
