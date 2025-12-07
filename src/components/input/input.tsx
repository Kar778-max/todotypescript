import { type ChangeEvent } from 'react'
import '../../App.scss'
import Button from '../button/button'

type InputProps = {
    text: string
    changeText: (e: ChangeEvent<HTMLInputElement>) => void
    add: () => void
}

const Input = ({ text, changeText, add }: InputProps) => {
    return (
        <div className='inputMin'>
            <input
                type="text"
                value={text}
                onChange={changeText}
                placeholder="Write the text..."
            />
            <Button add={add} />
        </div>
    )
}

export default Input