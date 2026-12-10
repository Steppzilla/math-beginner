import {useState} from "react";
import {allColors} from "../staticfunctions/allColors";

export default function ColorPaletteService() {

    const [myColors, setMyColors] = useState<string[]>([allColors[0],allColors[9]]);

    const changeColor = (color: string, index: number) => {
        var newColors = [...myColors];
        newColors[index] = color;
        setMyColors(newColors);
    }

    return {myColors, changeColor};
}
