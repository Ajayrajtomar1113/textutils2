import React, {useState} from 'react'

export default function TextForms(props) {
    const handleUPclick = ()=>{
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to UpperCase","success")
    }
    const handledOnChange = (evt)=>{
        setText(evt.target.value)
    }

    const handleLWclick = ()=>{
        let newtext = text.toLowerCase();
        setText(newtext)
        props.showAlert("Converted to LowerCase","success")
    }
    const cleartText = ()=>{
        let str = ""
        setText(str)
        props.showAlert("Text Cleared","success")
    }
    const [text , setText] = useState('');
     
  return (
        <>
            <div className='container' style={{color:props.mode === 'light' ? '#042743':'white'}}>
                <h1>{props.heading}</h1>
                <div className="mb-3">
                    <textarea className="form-control" onChange={handledOnChange} style={{backgroundColor:props.mode === 'light' ? 'white':'grey',color:props.mode === 'light' ? '#042743':'white'}} value={text} id="myBox" rows="10"></textarea>
                </div>
                <button className="btn btn-primary" onClick={handleUPclick}>Convert To UpperCase</button>
                <button className="btn btn-success mx-3" onClick={handleLWclick}>Convert To LowerCase</button>
                <button className="btn btn-primary" onClick={cleartText}>Clear text</button>
            </div>
            <div className="container my-5" style={{color:props.mode === 'light' ? '#042743':'white'}}>
                <h2>Your Text Summary</h2>
                <p> {text.split(" ").length} words and {text.length} character</p>
                <p>{0.008 * text.split(" ").length} minutes to read</p>
                <h2>Preview</h2>
                <p>{text.length>0?text:"Enter somthing to preview here!"}</p>
            </div>
        </>
  )
}
