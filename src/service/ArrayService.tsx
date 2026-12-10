import {NumberType} from "../type/NumberType";
import {useEffect, useState} from "react";
import {allColors} from "../staticfunctions/allColors";

export default function ArrayService() {

    const [rows, setRows] = useState<number>(10)
    const [allItems, setAllItems] = useState<NumberType[][]>([])

    const [chosenColor, setChosenColor] = useState<string>(allColors[7]);
    const [reihenZahl, setReihenzahl] = useState<number>(8);


    useEffect(() => {
            newEmptyArray();
        }
        , [])


    const rowCountdown = () => {
        let rowNum = rows;
        if (rowNum > 1) {
            rowNum--;
            let newItems: NumberType[][] = allItems;
            newItems.pop()
            //        saveItems(newItems);
        } else {
            rowNum = 10;
            //        saveItems(emptyArray(rowNum))
        }
        setRows(rowNum);
    }

    const newEmptyArray = () => {
        let ar: NumberType[][] = new Array(rows).fill([]);
        ar = ar.map((row, r) => {
            let rowArray = [];
            for (let i = 0; i < 10; i++) {
                let num = i + 1 + 10 * (r);
                rowArray.push(
                    {
                        number: num, color: ""
                    }
                );
            }
            return rowArray;
        });
        setAllItems([...ar]);
    }

    const newColoredArray = (reihenZahl: number, colors: string[]) => {

        let ar: NumberType[][] = new Array(rows).fill([]);
        ar = ar.map((row, r) => {
            let rowArray = [];
            for (let i = 0; i < 10; i++) {
                let num = i + 1 + 10 * (r);
                rowArray.push(
                    {
                        number: num, color:
                            ((num % (reihenZahl * 2)) <= reihenZahl && (num % (reihenZahl * 2)) > 0) ? colors[0] : colors[1]
                    }
                );
            }
            return rowArray;
        });
        setAllItems(ar);
    }

    const changeBoxColor = (row: number, cell: number, color: string) => {
        const newArray: NumberType[][] = allItems;
        newArray[row][cell].color = color;
        setAllItems([...newArray]);
    }

    return {
        newEmptyArray,
        allItems,
        rowCountdown,
        changeBoxColor,
        newColoredArray,
        chosenColor,
        setChosenColor,
        reihenZahl,
        setReihenzahl
    }
}


