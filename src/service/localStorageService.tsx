import {NumberType} from "../type/NumberType";
import {allColors} from "../staticfunctions/allColors";


export default function localStorageService(){
const localKey: string = "data";
const localColor: string = "color";

 const saveItems = (items: NumberType[][]) => {
    const valueAsString: string = JSON.stringify(items);
    localStorage.setItem(localKey, valueAsString);
}

 const saveColors = (colorArray: string[]) => {
    const colorString: string = JSON.stringify(colorArray)
    localStorage.setItem(localColor, colorString)
}

 const loadItems = () => {
    const valueString: string | null = localStorage.getItem(localKey);
    return valueString ? JSON.parse(valueString) : undefined;
}

 const loadColors = () => {
    const colorString: string | null = localStorage.getItem(localColor);
    return colorString ? JSON.parse(colorString) : [allColors[0], allColors[3]];
}

 const getActualRows: () => number = () => {
    const valueString: string | null = localStorage.getItem(localKey);
    if (valueString !== null) {
        let allItemArray = JSON.parse(valueString)
        console.log("returned: ", allItemArray.length)
        return allItemArray.length;
    }
    return 10;
    }

    return {saveItems, saveColors, loadItems, loadColors, getActualRows}
}



