
import Counter from '../src/components/Counter'
import Scene from '../src/components/Scene'
export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-bold underline">
        Hello, Next.js!
      </h1>
      <div className=' w-10 h-10'><Counter/></div>
      <Scene/>
    </>
  )
}