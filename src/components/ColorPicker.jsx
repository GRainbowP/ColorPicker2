

function ColorPicker({setcolor}) {
    return (
        <div>
            <input className="form-control form-control-color" type="color" onChange={(e) => setcolor(e.target.value)} />
        </div>
    )
}

export default ColorPicker