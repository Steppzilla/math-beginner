
import "../container/colorPicker.css";

export default function ColorPickerItem(
    props: {
        setActualColor: (color: string, index: number) => void,
        setShowColor: (showColor: boolean) => void,
        setChosenBoxIndex: (index: number) => void,
        chosenBoxIndex: number,
        colors: string[],
        name: string,
    }
) {
    const handleClick = (col: string) => {
        props.setActualColor(col, props.chosenBoxIndex);
        props.setShowColor(false);
    };

    const handleChoseBox = (index: number) => {
        props.setShowColor(true);
        props.setChosenBoxIndex(index);
    };

    return (
        <div className={props.name === "menu" ? "colorSlots" : "colorPaletteGrid"}>
            {props.colors.map((color, i) => (
                <div
                    key={color + i}
                    className={
                        props.name === "menu"
                            ? `colorSlot ${props.chosenBoxIndex === i ? "active" : ""}`
                            : "paletteColor"
                    }
                >

                    <button
                        type="button"
                        onClick={() => handleClick(color)}
                        className={"colorField " + color}
                        aria-label={`Farbe ${i + 1} auswählen`}
                    />

                    {props.name === "menu" && (
                        <button
                            type="button"
                            className="colorEditButton"
                            onClick={() => handleChoseBox(i)}
                        >
                            Ändern
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}
