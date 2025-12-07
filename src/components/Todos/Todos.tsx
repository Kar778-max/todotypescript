import React from 'react'
import type { Itodo } from '../../typs'
import '../../App.scss'

type TodosProps = {
    todos: Itodo[],
    remove: (id: number) => void
    chek:(id:number)=>void

}


const Todos = ({ todos ,remove,chek }: TodosProps) => {
    return (
        <div className="todos">
            {
                todos.map((todo) => {
                    return (<h3 key={todo.id} className='texter'>
                        <input type={'checkbox'} checked={todo.isDone} onChange={()=>chek(todo.id)} />
                        <span>{todo.title}</span>
                        <button onClick={()=>remove(todo.id)}>X</button>
                        
                    </h3>
                    )
                })
            }
        </div>
    )
}

export default Todos