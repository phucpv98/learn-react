import type { FC } from 'react';
import { useState } from 'react'

interface UseStateProps {}

const UseState: FC<UseStateProps> = () => {
   const [count, setCount] = useState(1) // giá trị khởi tạo là 1

  const [obj, setObj] = useState({
    name: "Nguyen Van A",
    age: 18,
    address: 'Ha Noi, VN'
  })

  const gifts : string[] = ['CPU','RAM','RGB']
  const [gift, setGift] = useState()

  const handleIncrease = () => {
    setCount(count + 1)                 // => count = setCount(n) <=> useState { count, setCount(n => n) }
  }

  const handleUpdate = () => {
    setObj(obj => {
      // handle Logic ...

      return {
        ...obj,
        bio: 'Ghét sự giả dối'
      }
    })
  }

  const randomGift = () => {
   const index = Math.floor(Math.random() * gifts.length)
   setGift(gifts[index]);
  }

  // Two-way Binding --- chủ yếu làm việc với FORM
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleRegister = () => {
   // CALL API
  }

  const [checked, setChecked] = useState()
  const courses = [
   {id: 1, name: 'HTML'},
   {id: 2, name: 'CSS'},
   {id: 3, name: 'JS'}
  ]

  const handleRadio = () => {
   // Call API ...
   console.log({id: checked})
  }
  
  //-----------------------//

  return (
   <>
      <h1>{count}</h1>
      <button onClick={handleIncrease}>Increase</button>
      <br />
      <button onClick={handleUpdate}>Update</button>
      <h2>{JSON.stringify({obj})}</h2>
      <br />
      <h1>{gift || 'Chưa có phần thưởng'}</h1>
      <button onClick={randomGift}>Lấy thưởng</button>

      <br />
      <input 
         value={name}   // two-way binding
         onChange={e => setName(e.target.value)} 
      />
      <input 
         value={email}   // two-way binding
         onChange={e => setEmail(e.target.value)} 
      />
      <button onClick={handleRegister}>Register</button>

      <br />
      {courses.map(course => (
         <div key={course.id}>
            <input 
               type="radio" 
               checked={checked === course.id}
               onChange={() => setChecked(course.id)}
            />
            {course.name}
         </div>
      ))}
   </>
  )
};

export default UseState;
