import React from 'react'
import '../../App.scss'

type ButtonProps = {
    add: () => void
}

const Button = ({ add }: ButtonProps) => {
    return (
        <div className='clicmin'>
            <button onClick={add}>+</button>
        </div>
    )
}

export default Button
