import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { Trash2 } from 'lucide-react'

const DoctorsList = () => {

  const { doctors, changeAvailability, aToken, getAllDoctors, deleteDoctor } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      getAllDoctors()
    }
  }, [aToken])

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this doctor?")
    if (confirmDelete) {
      await deleteDoctor(id)
      getAllDoctors() // Refresh after deletion
    }
  }

  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll'>
      <h1 className='text-lg font-medium'>All Doctors</h1>
      <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6'>
        {doctors.map((item, index) => (
          <div
            className='border border-[#C9D8FF] rounded-xl max-w-56 overflow-hidden relative group'
            key={index}
          >
            {/* Delete icon */}
            <button
              onClick={() => handleDelete(item._id)}
              className='absolute top-2 right-2 p-1 rounded-full bg-red-100 hover:bg-red-200 transition-all'
              title='Delete Doctor'
            >
              <Trash2 className='w-4 h-4 text-red-500' />
            </button>

            <img className='bg-[#EAEFFF] group-hover:bg-green-800 transition-all duration-500 w-full' src={item.image} alt="" />
            <div className='p-4'>
              <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
              <p className='text-[#5C5C5C] text-sm'>{item.speciality}</p>
              <div className='mt-2 flex items-center gap-1 text-sm'>
                <input onChange={() => changeAvailability(item._id)} type="checkbox" checked={item.available} />
                <p>Available</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DoctorsList
