import foodImage from '../../assets/img1.jpg'

const CourseCard = ({ img, courseName, price, category,Coursetime }) => {
  const image = img === 'img1.jpg' ? foodImage : img || foodImage

  return (
    <article className="coursecard shrink-0 w-96 rounded-4xl mt-3 bg-white text-black  shadow-[0_2px_15px_rgba(42,29,22,0.2)] transition-all hover:shadow-[0_2px_15px_rgba(42,29,22,0.6)]">
      <div className="relative flex">
        <img src={image} alt={courseName}className="h-60 w-full rounded-3xl object-cover"/>
        <div className='absolute flex p-2 justify-between w-full items-center'>
           <div>
            <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-md font-semibold text-white backdrop-blur-md font-os">{category}</span>
           </div>
          <div className='rounded-full border border-white/20 bg-black/40 flex items-center p-1 backdrop-blur-md'>
             <img src="https://img.icons8.com/?size=100&id=w0wAxnBWQKQs&format=png&color=ffffff" alt="" className='h-8 ' />
          </div>
        </div>
      </div>

      <div className='flex items-end justify-between'>
        <div className="flex items-start flex-col justify-between gap-1 p-3">
        <h2 className="text-3xl ml-1 font-normal leading-snug">{courseName}</h2>
        <div className=' flex items-center'>
            <img src="https://img.icons8.com/?size=100&id=PIkeQAMDBOLj&format=png&color=000000" alt="" className='h-6 mt-0.5'/>
            <h3>{Coursetime}</h3>
        </div>
        <div className='mt-3 mb-2'>
            <span className="shrink-0 rounded-full bg-[#242424] px-4 py-2 text-xl font-semibold text-white">
          {new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
          }).format(price)}
        </span>
        </div>
      </div>
      <div>
        <img src="https://img.icons8.com/?size=100&id=39808&format=png&color=000000" alt="" className='h-14 m-2'/>
      </div>
      </div>
    </article>
  )
}

export default CourseCard
