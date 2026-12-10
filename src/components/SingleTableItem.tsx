import {NumberType} from "../type/NumberType";

type TableOfNumbersSingleBoxProps = {
    rowIndex: number,
    cellIndex: number,
    numberItem: NumberType,
    actualColor: string,
    setColor: (row: number, cell: number, color: string) => void,
    cellClassName: string,
}

export default function SingleTableItem(props: TableOfNumbersSingleBoxProps) {

    const handleClick = () => {
        props.setColor(props.rowIndex, props.cellIndex, props.actualColor);
    }

    return (
        <button
            onClick={handleClick}
            className={props.cellClassName + " " + props.numberItem.color}
            key={props.numberItem.number}
        > {props.numberItem.number}
        </button>
    )
}
