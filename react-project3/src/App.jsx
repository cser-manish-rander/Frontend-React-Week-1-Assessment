import React from 'react'
import GrandParent from './PropsComponents/GrandParent'
import ContextComponent from './ContextComponent/ContextComponent'
import ContextParent from './ContextComponent/ContextParent'
import Products from './Products'

const App = () => {
  return (
    <div>

{/* <GrandParent/> */}
<ContextComponent>
     <ContextParent/>
</ContextComponent>

 <Products/>
    </div>
  )
}

export default App