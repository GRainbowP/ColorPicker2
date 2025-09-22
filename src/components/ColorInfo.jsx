

function ColorInfo({color}) {

    function hexToRgb(hex) {
        var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    var rgb = hexToRgb(color)
    return (
        <div>
           Kolor w Hex: <span class="badge text-bg-secondary">{color}</span>
           <br/>
           Kolor w RGB: <span class="badge text-bg-secondary">{rgb.r} {rgb.g} {rgb.b}</span>
        </div>
    )
}

export default ColorInfo