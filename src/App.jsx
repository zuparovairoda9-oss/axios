import React, { useEffect, useState } from 'react'
import { HiOutlineXCircle } from "react-icons/hi"
import fetchAxios from '../axios/fetchAxios'
import { AiTwotoneDelete } from "react-icons/ai";
import { MdOutlineEdit } from "react-icons/md";



const App = () => {

  const [openModal, setOpenModal] = useState(false)

  const [movie, setMovie] = useState(
    {
      img_url: '',
      title: '',
      IMdb_rating: 0,
      year: 0,
      country: ''
    }
  )


  const [data, setData] = useState([])



  const [id, setId] = useState(null)


  // input ichidagi malumotlarni statega saqlash

  const handleChange = (e) => {
    const { name, value } = e.target

    setMovie(prev => ({
      ...prev,
      [name]: value
    }))
  }


  // mockapi ga ma'lumot qo'shish

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetchAxios.post("/movies", movie)

    if (res.status == 201) {
      alert("New movie is added successfully")
      setMovie(
        {
          img_url: '',
          title: '',
          IMdb_rating: 0,
          year: 0,
          country: ''
        }
      )
      getData()
    }

  }



  // mockapi dagi ma'lumotlarni olib kelish

  const getData = async () => {
    const res = await fetchAxios.get('/movies')
    setData(res.data)
  }

  useEffect(() => {
    getData()
  }, [])

  console.log(data)



  const handleUpdate = async (e) => {
    e.preventDefault()
    const res = await fetchAxios.put(`/movies/${id}`, movie )
    setOpenModal(false)

    getData()
  }


  // mockapi dagi ma'lumotlarni yangilash

  const updateData = async (e, item) => {
    
    setOpenModal(true)
    setId(item.id)
    setMovie(
        {
          img_url: item.img_url,
          title: item.title,
          IMdb_rating: item.IMdb_rating,
          year: item.year,
          country: item.country
        }
      )

    console.log(res);
  }
  



  return (
    <div className='h-screen'>
      <button onClick={() => setOpenModal(true)}>Add</button>

      <div className='grid grid-cols-4'>
        {
          data?.map((m) => (
            // card movie
            <div className='w-[300px] shadow-md'>
              <img className='w-full h-[350px]' src={m.img_url} alt="" />
              <div>
                <h1 className='font-bold text-xl'>{m.title}</h1>
                <p>Country : {m.country}</p>
                <p>Rating : {m.IMdb_rating}/10</p>
                <p>Published in <span>{m.year}</span></p>
                <div className='flex justify-end gap-2 text-xl'>
                  <button><AiTwotoneDelete /></button>
                  <button onClick={() => updateData(m)}><MdOutlineEdit /></button>
                </div>
              </div>
            </div>
          ))
        }
      </div>

      {/* modal */}
      {
        openModal ? (
          <div className='absolute w-full h-full bg-black/55 top-0'>
            <div className='flex justify-center items-center h-full'>
              <HiOutlineXCircle onClick={() => setOpenModal(false)} className='text-3xl absolute top-40 right-40 hover:text-red-500' />
              <div className='w-[500px] bg-white p-5'>
                <h1>Register</h1>
                <form onSubmit={id ? handleUpdate : handleSubmit}>
                  <input className='p-2 border-2 border-blue-500 w-full rounded-md mb-3' value={movie.img_url} onChange={handleChange} name='img_url' type="text" placeholder='Enter movie img_url' />
                  <input className='p-2 border-2 border-blue-500 w-full rounded-md mb-3' value={movie.title} onChange={handleChange} name='title' type="text" placeholder='Enter movie title' />
                  <input className='p-2 border-2 border-blue-500 w-full rounded-md mb-3' value={movie.IMdb_rating} onChange={handleChange} name='IMdb_rating' type="number" placeholder='Enter IMdb_rating ' />
                  <input className='p-2 border-2 border-blue-500 w-full rounded-md mb-3' value={movie.year} onChange={handleChange} name='year' type="number" placeholder='Enter movie year' />
                  <input className='p-2 border-2 border-blue-500 w-full rounded-md mb-3' value={movie.country} onChange={handleChange} name='country' type="text" placeholder='Enter movie country' />
                  <div className='flex justify-end'>
                    <button type='submit' className='bg-green-400 px-3 py-2 text-white'>
                      {
                        id ? ("Update") : ("Add")
                      }
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : ("")
      }
    </div>
  )
}


export default App