import HexagonDiagram from '../serviceComponent/HexagonDiagram';
import ServiceHome from '../serviceComponent/ServiceHome';

const Service = () => {
  return (
    <div className='w-full h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-6 py-20'>
      <ServiceHome />
       <HexagonDiagram />

    </div>
  )
}

export default Service