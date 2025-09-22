

function ColorPreview({color}) {
    return (
        <div>
            <p>Podgląd koloru niżej</p>
            <p style={{backgroundColor: color}}>&nbsp;</p>
        </div>
    )
}

export default ColorPreview;