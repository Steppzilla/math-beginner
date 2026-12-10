import ColorPickerItem from "../components/ColorPickerItem";
import {allColors} from "../staticfunctions/allColors";
import React, {useState} from "react";
import ColorPaletteService from "../service/ColorPaletteService";

export default function ColorPicker(
    props: {
        chosenColor: string,
        setChosenColor: (col: string, index: number) => void,
        myColors: string[],
        changeColor: (color: string, index: number) => void,
    }
) {
    const [showColor, setShowColor] = useState<boolean>(false)


    const [chosenBoxIndex, setChosenBoxIndex] = useState<number>(0);


    return (
        <>

            {showColor && (
                <div
                    className="colorPickerOverlay"
                    onClick={() => setShowColor(false)}
                >
                    <div
                        className="colorPickerContainer"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="colorPickerPopupHeader">
                            <div>
                                <strong>Farbe auswählen</strong>
                                <span>Malfläche {chosenBoxIndex + 1}</span>
                            </div>

                            <button
                                type="button"
                                className="colorPickerClose"
                                onClick={() => setShowColor(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <ColorPickerItem
                            setActualColor={props.changeColor}
                            setShowColor={setShowColor}
                            setChosenBoxIndex={setChosenBoxIndex}
                            chosenBoxIndex={chosenBoxIndex}
                            colors={allColors}
                            name={"farbpalette"}
                        />
                    </div>
                </div>
            )}

            <div>
                <div className={"colorPicker noprint"}>
                    <ColorPickerItem setActualColor={props.setChosenColor}
                                     setShowColor={setShowColor}
                                     setChosenBoxIndex={setChosenBoxIndex}
                                     chosenBoxIndex={chosenBoxIndex}
                                     colors={props.myColors}
                                     name={"menu"}
                    />
                </div>
            </div>

            <div className={"chosenColor noprint"} style={{
                backgroundColor: "#" + props.chosenColor,
            }}>
                &nbsp;
            </div>
        </>
    )
}
