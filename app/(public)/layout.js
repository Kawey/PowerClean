export default function PublicLayout({ children }) {
  return (
    <>    
      {children}
      <div className='absolute bottom-0 w-full h-24 bg-amber-100'>Footer</div>
    </>
  )
}